# Genera data/b2: textos de la Berean Standard Bible (dominio público) y tiempos de cada versículo.
# Fuentes, en la carpeta S: bibles/en_bsb.json y study/times_*.txt de github.com/crisptech/bible-widget (Unlicense).
import json
S='/home/claude/work/bsb/';O='/home/claude/northstar-english-studio/data/b2/'
W={b['name']:b['chapters'] for b in json.load(open(S+'w_en_bsb.json'))}
N=(('proverbs','Proverbs','Proverbs','Pro'),('psalms','Psalms','Psalm','Psa'),('romans','Romans','Romans','Rom'))
ID3={"105":34664,"052":34019,"053":33253,"054":33480,"058":33174,"056":32889,"057":13174,"055":33217,"059":27152}
H=open(S+'t_times_hays.txt').read().split('\n');T={'hays':H,'souer':open(S+'t_times_souer.txt').read().split('\n'),'armenta':open(S+'t_armenta.txt').read().split('\n')};out={k:{} for k in T}
for f,b,t,a in N:
    K=json.load(open(O+'../b1/'+f+'.json'))['ch'];ch=[]
    for i,c in enumerate(W[b]):
        assert len(c) in(len(K[i]['p']),)or b=='Romans',(b,i+1,len(c));ch.append({'t':f'{t} {i+1}','p':[f'{j+1}| {x.strip()}' for j,x in enumerate(c) if x.strip()]})
    json.dump({'ch':ch},open(O+f+'.json','w'),ensure_ascii=False,separators=(',',':'));print(f,len(ch),sum(len(c['p']) for c in ch))
    for r in T:
        L=[]
        for i,l in enumerate(H):
            if f'_{a}_' not in l:continue
            name,size,_,*st=T[r][i].split();c=len(L);at=0;s=[];n0=len(K[c]['p'])
            if len(st)==n0-1:st=st[:23]+['-']+st[23:]   # Romanos 16:24 no está en la BSB
            assert len(st)==n0,(r,a,c+1,len(st),n0)
            base=0
            if r=='armenta':fn,p=name.split('@');k=fn[6:9];base=(int(p)-ID3[k])/8000
            for x in st:
                if x!='-':at+=int(x)
                s.append(None if x=='-' else round(base+at/10,1))
            L.append([int(k),round(base+int(size)/8000,1),s] if r=='armenta' else s)
        out[r][f]=L
json.dump(out,open(O+'tiempos.json','w'),separators=(',',':'))
