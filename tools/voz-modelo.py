# Prepara los archivos de la voz natural del lector (voz1/ y data/voz1/). Se ejecuta una vez; si algo cambia, usa carpetas nuevas (voz2).
# Necesita: kokoro-v1.0.onnx, kokoro-v1.0.int8.onnx y voices-v1.0.bin (versiones de github.com/thewh1teagle/kokoro-onnx), misaki y los paquetes de npm onnxruntime-web y phonemizer.
import sys,json,glob,shutil,os,numpy as np,onnx,onnxruntime as ort
from onnx import helper,numpy_helper as nh,TensorProto as T
SRC,MIS,CFG,NPM=sys.argv[1:5];MB=24*1024*1024
def duraciones(m):
    # La duración de cada sonido sale como segundo resultado: con ella se sabe qué palabra suena en cada momento.
    g=m.graph;r=next(n for n in g.node if n.name=='/encoder/Round');c=next(n for n in g.node if r.output[0] in n.input)
    c_out=c.output[0];g.node.append(helper.make_node('Identity',[c_out],['dur']));g.output.append(helper.make_tensor_value_info('dur',T.FLOAT,None));return m
def mitad(m):
    # Pesos en 16 bits que se abren en 32 al cargar: la mitad de descarga y el mismo cálculo.
    g=m.graph;new=[]
    for t in list(g.initializer):
        if t.data_type==T.FLOAT and np.prod(t.dims)>=256:
            n=t.name;t.CopyFrom(nh.from_array(nh.to_array(t).astype(np.float16),n+'_h'));new.append(helper.make_node('Cast',[n+'_h'],[n],to=T.FLOAT,name=f'w16_{len(new)}'))
    for i,n in enumerate(new):g.node.insert(i,n)
    return m
man={'v':1}
for k,f,fn in(('cpu','kokoro-v1.0.int8.onnx',lambda m:m),('gpu','kokoro-v1.0.onnx',mitad)):
    b=fn(duraciones(onnx.load(f'{SRC}/{f}'))).SerializeToString();open(f'/tmp/{k}.onnx','wb').write(b);P=[b[i:i+MB] for i in range(0,len(b),MB)];man[k]=[len(x) for x in P]
    for i,x in enumerate(P):open(f'voz1/{k}-{i}.bin','wb').write(x)
V=json.load(open(CFG))['vocab'];man['vocab']=V;vo=np.load(f'{SRC}/voices-v1.0.bin')
for v in('af_heart','bf_emma','am_michael','bm_george'):vo[v].astype(np.float16).tofile(f'data/voz1/{v}.bin')
for f,a in(('us','us'),('gb','uk')):
    g=json.load(open(f'{MIS}/{f}_gold.json'));s={k:v for k,v in json.load(open(f'{MIS}/{f}_silver.json')).items() if k not in g}
    for k,v in g.items():
        if isinstance(v,dict):g[k]={x:y for x,y in v.items() if y}
    json.dump({'g':g,'s':s},open(f'data/voz1/fon-{a}.json','w'),ensure_ascii=False,separators=(',',':'))
# Frase de control: comprueba en cada equipo que la tarjeta gráfica calcula bien.
p='ðə nˈAbəɹz wɜɹ ɹˈidɪŋ baɪ ðə wˈɪndO.'.replace('aɪ','I');t=[V[c] for c in p];st=vo['af_heart'][len(t)].astype(np.float32).reshape(1,256)
w,d=ort.InferenceSession('/tmp/gpu.onnx').run(None,{'tokens':np.array([[0,*t,0]],dtype=np.int64),'style':st,'speed':np.array([1],dtype=np.float32)});w=w.ravel()
man['ref']={'p':p,'n':int(w.size),'d':int(d.sum()),'e':[round(float(np.sqrt((x**2).mean())),4) for x in np.array_split(w,40)]}
O=NPM+'/onnxruntime-web/dist/'
for f in('ort.webgpu.min.mjs','ort.wasm.min.mjs','ort-wasm-simd-threaded.asyncify.mjs','ort-wasm-simd-threaded.mjs'):shutil.copy(O+f,'data/voz1/'+f.replace('.mjs','.js'))
shutil.copy(NPM+'/phonemizer/dist/phonemizer.js','data/voz1/phonemizer.js')
# El motor va en partes .bin: algunos navegadores y redes no dejan pasar los archivos .wasm.
for k,f in(('mcpu','ort-wasm-simd-threaded.wasm'),('mgpu','ort-wasm-simd-threaded.asyncify.wasm')):
    b=open(O+f,'rb').read();P=[b[i:i+MB] for i in range(0,len(b),MB)];man[k]=[len(x) for x in P]
    for i,x in enumerate(P):open(f'voz1/{k}-{i}.bin','wb').write(x)
json.dump(man,open('data/voz1/m2.json','w'),ensure_ascii=False,separators=(',',':'))
