# Genera data/b1 a partir de los .epub de dominio público, descomprimidos en la carpeta actual.
# Uso: python tools/biblia.py (carpetas: Romans_KJV, Proverbs_KJV, Psalms_KJV, Psalms_Issac_Walsts y the-pilgrim-s-progress-en)
# De Bunyan solo toma su texto: deja fuera prólogos, biografía y notas, que tienen derechos.
import re,html,glob,json,os
O=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../data/b1/')
def raw(fs):
    s=''
    for f in sorted(fs):
        t=open(f,encoding='utf8').read();t=re.sub(r'<head[\s\S]*?</head>','',t);s+=html.unescape(re.sub('<[^>]+>','',t))+'\n'
    return s[s.index('*** START'):s.index('*** END')]
q=lambda t:re.sub(r'‘(?=(Tis|tis|Twas|twas|Twill|twill|Twere|twere|Twould|twould|gainst|midst|mongst|mong|bove|tween|scap|stablish)\b)','’',q0(t))
q0=lambda t:re.sub(r'(^|[\s(\[—-])"',r'\1“',re.sub(r"(^|[\s(\[—-])'(?=[A-Za-z])",r"\1‘",t)).replace('"','”').replace("'",'’')
def bible(d,name,title):
    v=re.split(r'(\d\d):(\d\d\d):(\d\d\d)',raw(glob.glob(d+'/OEBPS/*txt.xhtml')));ch={}
    for i in range(1,len(v),4):ch.setdefault(int(v[i+1]),[]).append((int(v[i+2]),q(' '.join(v[i+3].split())).replace('’LORD','LORD')))
    for c,l in ch.items():assert [x[0] for x in l]==list(range(1,len(l)+1)),(c,len(l))
    o=[{'t':f'{title} {c}','p':[f'{a}| {t}' for a,t in ch[c]]} for c in sorted(ch)];print(name,len(o),sum(len(c['p']) for c in o),sum(len(' '.join(c['p']).split()) for c in o))
    json.dump({'ch':o},open(O+name+'.json','w'),ensure_ascii=False,separators=(',',':'));return o
R=bible('Romans_KJV','romans','Romans');P=bible('Proverbs_KJV','proverbs','Proverbs');S=bible('Psalms_KJV','psalms','Psalm')
# Watts
w=raw(glob.glob('Psalms_Issac*/OEBPS/*txt.xhtml'));w=w[w.index('Psalm 1:1. Common Metre'):];w='\n'+w
parts=re.split(r'\n\s*(Psalm \d+[^\n]*)\n',w);W={};bad=[]
for i in range(1,len(parts),2):
    h=parts[i];n=int(re.match(r'Psalm (\d+)',h)[1]);body=parts[i+1]
    bl=[];cur=[]
    for ln in body.split('\n'):
        ln=ln.strip()
        if re.match(r'\[?\d+\.? [\[“"\'(A-Z]',ln) and cur and bl is not None and not re.match(r'\d+ \d',ln):bl.append(cur);cur=[ln]
        elif ln:cur.append(ln)
    if cur:bl.append(cur)
    first=bl[0]
    sub='' 
    if not re.match(r'\[?\d+\.? [\[“"\'(A-Z]',first[0]):sub=' '.join(first);bl=bl[1:]
    st=[]
    for b in bl:
        m=re.match(r'(\[?)(\d+)\.? (.*)',b[0]);
        if not m:bad.append((h,b[:2]));continue
        L=[m[3]]+b[1:];L=[x.strip(' ') for x in L]
        L=[re.sub(r'[\[\]]','',x) for x in L if not re.fullmatch(r'[\[\](]?\s*(PAUSE|Pause)[^a-z]*.*',x) and not re.match(r'(PAUSE|Pause)\b',x)]
        st.append(f"{m[2]}| "+q('\n'.join(L)))
    W.setdefault(n,[]).append((re.sub(r'^Psalm \d+[:.]?\s*','',h),sub,st))

L0=[]
for n in W:
    out=[]
    for h,sub,st in W[n]:
        z=[]
        for y in st:
            ls=[]
            for x in y.split('| ',1)[1].split('\n'):
                if re.match(r'(Note[.,]|Doxology|The Christian Doxology)',x):break
                if re.match(r'(Ver\. |Repeat the (first|fourth) stanza|EPIPHONEMA)',x):continue
                x=x.replace('voices..','voices.');x=re.sub(r'^“','',x) if ls and ls[-1].startswith('“') or ls and x.startswith('“') and '“' in ''.join(ls) and '”' not in ''.join(ls) else x
                ls.append(x)
            for k in range(0,len(ls),8):z.append('\n'.join(ls[k:k+8]))
            if re.search(r'\nDoxology|Christian Doxology',y):break
        sub=re.sub(r'\s*Ver\. [\d ]+\.( paraphrased\.)?','',sub)
        if sub.startswith('Holy resolutions. That thy'):sub='Holy resolutions.';z.insert(0,'O that thy statutes every hour\nMight dwell upon my mind!\nThence I derive a quickening power,\nAnd daily peace I find.')
        if z:out.append((sub,z))
    W[n]=out
o=[]
for n in sorted(W):
    p=[]
    for k,(sub,z) in enumerate(W[n]):
        t=q(sub).strip() or 'Praise'
        if re.match(r'(The same|As the|To the tune)',t) and not re.match(r'(As|To) the[^.]*\. (.+)',t):t='Another version'
        m=re.match(r'(?:As|To) the[^.]*\. (.+)',t);t=m[1] if m else t
        p.append('# '+t);p+= [f'{a+1}| {x}' for a,x in enumerate(z)]
    o.append({'t':f'Psalm {n}','p':p})
json.dump({'ch':o},open(O+'watts.json','w'),ensure_ascii=False,separators=(',',':'));print('watts',len(o),sum(len(' '.join(c['p']).split()) for c in o))
odd=[(c['t'],x) for c in o for x in c['p'] if not x.startswith('# ') and len(x.split('\n')) not in(4,6,8)];print(len(odd),odd[:9]);print(sorted({x for c in o for x in c['p'] if x.startswith('# ') and len(x)>130})[:9])
# Bunyan: solo el texto de 1678, sin prólogos, biografía ni notas de la edición
T=['The dream begins','The Wicket Gate is shown','The Slough of Despond','The Wicket Gate and the Interpreter’s House','The Cross','Simple, Sloth and Presumption','The Hill Difficulty and the Palace Beautiful','The Valley of Humiliation','Apollyon and the Valley of the Shadow of Death','Faithful, Talkative and Vanity Fair','Hopeful, By-ends and Doubting Castle','The Delectable Mountains','Ignorance, Little-Faith and the Flatterer','The Enchanted Ground and Beulah','The River and the Celestial City']
B=[];P='the-pilgrim-s-progress-en/OEBPS/Text/'
def para(f):
    t=open(P+f,encoding='utf8').read();t=re.sub(r'<head[\s\S]*?</head>','',t);t=re.sub(r'<sup>[\s\S]*?</sup>','',t);r=[];v=0
    for c,x in re.findall(r'<p class="([^"]*)"[^>]*>([\s\S]*?)</p>',t):
        if c.startswith('foot') or c=='ch':continue
        x='\n'.join(y for y in(' '.join(z.split()) for z in html.unescape(re.sub('<[^>]+>','',re.sub(r'\s*<br ?/?>\s*','\x01',x))).split('\x01')) if y)
        if not x or x=='THE END':continue
        x=x.replace('he quickly takes got up with','he quickly got up with').replace('Where fore','Wherefore').replace('”.','.”')
        x=re.sub(r'‘(?=(twas|twill|tis|Tis|Twas|Cause)\b)','’',x)
        if c.startswith('block'):
            if v and c=='block sgc-1':r[-1]+='\n'+x
            else:r.append(x)
            v=1
        else:r.append(x);v=0
    return r
for i in range(1,16):B.append({'t':T[i-1],'p':para(f'chapter{i}.html')})
B.append({'t':'The author’s conclusion','p':para('conc.html')})
json.dump({'ch':B},open(O+'pilgrim.json','w'),ensure_ascii=False,separators=(',',':'));print('bunyan',[len(' '.join(c['p']).split()) for c in B])
for c in B:print('>>',c['t'],'|',c['p'][0][:150],'...',c['p'][-1][-150:])
