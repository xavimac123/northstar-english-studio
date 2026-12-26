// Edición para Google Play: copia la app sin nada del espacio Kids y la deja en dist-play/.
import {cp,rm,mkdir,readFile,writeFile,readdir} from 'node:fs/promises';import {build} from 'esbuild';
const cfg=JSON.parse(await readFile('tools/play.config.json')),D='dist-play/',FB=(await readFile('js/config.js','utf8')).match(/export const FIREBASE=([\s\S]*?);\s*$/)[1];
const KIDS=/^(kids|content-kids|content-units|content-kcan|method-kids)\.js$/,read=f=>readFile(D+f,'utf8'),write=(f,s)=>writeFile(D+f,s);
await rm(D,{recursive:true,force:true});await mkdir(D);for(const d of ['css','fonts','data','legal'])await cp(d,D+d,{recursive:true});for(const f of ['index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'])await cp(f,D+f);
await cp('js',D+'js',{recursive:true,filter:s=>!KIDS.test(s.split(/[\\/]/).pop())});await cp('audio',D+'audio',{recursive:true,filter:s=>!/[\\/][kc]\d+\.mp3$/.test(s)});
await write('js/config.js',`export const EDITION=${JSON.stringify({id:'play',kids:false,ads:cfg.admob,site:cfg.sitio})};\nexport const FIREBASE=${FB};\n`);
const T=(await import('../js/times.js')).TIMES;await write('js/times.js','export const TIMES='+JSON.stringify(Object.fromEntries(Object.entries(T).filter(([k])=>!/^[kc]\d+$/.test(k))))+';\n');
let h=await read('index.html');h=h.replace(/<nav id="space"[\s\S]*?<\/nav>/,'').replace(/Preparación para Cambridge B2 First y registro de clases de inglés en casa\./,'Práctica de inglés para el nivel B2.');await write('index.html',h);
let m=JSON.parse(await read('manifest.webmanifest'));m.name=m.short_name=cfg.nombre;m.description='Práctica de inglés para el nivel B2';await write('manifest.webmanifest',JSON.stringify(m));
let x=await read('js/main.js');x=x.replace("const K=EDITION.kids?await import('./kids.js'):null;",'const K=null;');await write('js/main.js',x);
let st=await read('js/store.js');st=st.replace(",'students','classes'",'').replace(/ for\(const st of o\.kids\.students[\s\S]*?\n return s\}/,' return s}');await write('js/store.js',st);
let css=await read('css/app.css');await write('css/app.css',css);
if(cfg.nombre!=='Northstar')for(const f of ['index.html',...(await readdir(D+'js')).map(f=>'js/'+f),...(await readdir(D+'legal')).map(f=>'legal/'+f)])await write(f,(await read(f)).replaceAll('Northstar',cfg.nombre));
await build({entryPoints:['tools/native-android.mjs'],bundle:true,minify:true,format:'esm',target:'es2022',outfile:D+'js/native.js',allowOverwrite:true});
// Si quedara algo de Kids, la compilación se detiene.
const bad=[];for(const f of await readdir(D,{recursive:true}))if(/\.(js|html|css|webmanifest)$/.test(f)){const s=await read(f);if(/Clases en casa|Mis hijos|kids\.js|content-units|#\/k\/|learnenglishkids/.test(s))bad.push(f)}
for(const f of await readdir(D+'audio'))if(/^[kc]\d+\.mp3$/.test(f))bad.push(f);if(bad.length){console.error('Quedan restos de Kids en:',bad.join(', '));process.exit(1)}console.log('dist-play listo, sin Kids');
