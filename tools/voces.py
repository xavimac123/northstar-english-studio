# Genera audio/v1 (palabras y frases sueltas en dos acentos) con Kokoro-82M, de licencia Apache 2.0.
# Uso: python tools/voces.py textos.json carpeta_del_modelo [parte 0 o 1]
#   textos.json: {"ph": ["frase", ...], "wd": ["palabra", ...]}
#   El modelo (kokoro-v1.0.onnx y voices-v1.0.bin) se baja de las publicaciones de github.com/thewh1teagle/kokoro-onnx
# Necesita Python 3.12, ffmpeg y: pip install "misaki[en]" kokoro-onnx soundfile numpy en_core_web_sm
# Al final escribe index.json. Si añades voces nuevas para textos que ya existen, usa otra carpeta: el navegador guarda los audios.
import sys,json,os,re,subprocess
import numpy as np
from misaki import en,espeak
from kokoro_onnx import Kokoro
T=json.load(open(sys.argv[1],encoding='utf8'));M=sys.argv[2];part=int(sys.argv[3]) if len(sys.argv)>3 else None
O=os.path.join(os.path.dirname(__file__),'..','audio','v1')
k=Kokoro(M+'/kokoro-v1.0.onnx',M+'/voices-v1.0.bin');V={'uk':'bf_emma','us':'af_heart'}
G={a:en.G2P(trf=False,british=a=='uk',fallback=espeak.EspeakFallback(british=a=='uk')) for a in V}
def norm(t):return re.sub(r"^[^a-z0-9]+|[^a-z0-9]+$",'',re.sub(r'\s+',' ',t.lower().replace('’',"'").replace('‘',"'")))
def fid(t):
    n=norm(t)
    if len(n)<33 and re.fullmatch(r"[a-z' -]+",n):return n.replace(' ','_').replace("'",'.')
    h=5381
    for c in n.encode('utf-16-le'):h=(h*33^c)&0xffffffff
    return 'x%08x'%h
L=[(t,1) for t in T['ph']]+[(t,0) for t in T['wd']]
for i,(t,isp) in enumerate(L):
    if part is not None and i%2!=part:continue
    for a in V:
        d=os.path.join(O,a);os.makedirs(d,exist_ok=True);f=os.path.join(d,fid(t)+'.mp3')
        if os.path.exists(f):continue
        p=G[a](t)[0]
        if not isp:p=p.strip('.?!, ')+'.'
        w,r=k.create(p,voice=V[a],speed=.95 if isp else .88,is_phonemes=True)
        m=np.abs(w);z=np.where(m>.012*m.max())[0];w=w[max(0,z[0]-int(.03*r)):z[-1]+int(.09*r)]
        w=w/np.abs(w).max()*.89;n=int(.015*r);w[-n:]*=np.linspace(1,0,n);w=np.concatenate([np.zeros(int(.04*r)),w])
        subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(r),'-ac','1','-i','-','-c:a','libmp3lame','-b:a','48k','-write_xing','0','-map_metadata','-1',f],input=w.astype(np.float32).tobytes(),check=True)
a=set(os.listdir(O+'/uk'))&set(os.listdir(O+'/us'))
json.dump(sorted(x[:-4] for x in a),open(O+'/index.json','w'),separators=(',',':'))
