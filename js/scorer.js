// Quién evalúa la voz. Hoy: la comparación local (voice.js) y la transcripción del navegador.
// Para sumar Azure u otro servicio basta con poner en config.js la dirección de TU servidor: la clave vive allí, nunca en esta app.
import {SPEECH} from './config.js';
import {norm} from './ui.js';
export const canHear=()=>'webkitSpeechRecognition' in window||'SpeechRecognition' in window;
export const canScore=()=>!!SPEECH?.url;
// Escucha una frase y devuelve el texto que entendió el navegador (usa su servicio en línea).
export function hear(lang,onstart){let r;const done=new Promise((ok,no)=>{const R=window.SpeechRecognition||window.webkitSpeechRecognition;r=new R();r.lang=lang;r.continuous=false;r.interimResults=false;r.maxAlternatives=1;let t=null;r.onstart=onstart;r.onresult=e=>{t=[...e.results].map(x=>x[0].transcript).join(' ')};r.onerror=e=>no(e.error);r.onend=()=>ok(t);r.start()});return{done,stop:()=>r.stop()}}
// Qué palabras de la frase no aparecen en lo que se entendió, en orden.
export function missed(words,heard){const f=s=>norm(s).split(' ').filter(Boolean),a=words.flatMap((w,i)=>f(w).map(x=>[x,i])),b=f(heard.replace(/\bwanna\b/gi,'want a').replace(/\bcould ya\b/gi,'could you')),n=a.length,m=b.length,L=Array.from({length:n+1},()=>new Uint8Array(m+1));for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)L[i][j]=a[i][0]===b[j]?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);const bad=new Set;let i=0,j=0;while(i<n){if(j<m&&a[i][0]===b[j]){i++;j++}else if(j<m&&L[i][j+1]>=L[i+1][j])j++;else bad.add(a[i++][1])}return[...bad]}
// Admite la respuesta de Azure tal cual o una ya resumida por el servidor.
export function read(j){const b=j.NBest?.[0];if(!b)return j;const p=b.PronunciationAssessment||b;return{accuracy:p.AccuracyScore,fluency:p.FluencyScore,completeness:p.CompletenessScore,prosody:p.ProsodyScore,words:(b.Words||[]).map(w=>{const q=w.PronunciationAssessment||w;return{word:w.Word,score:q.AccuracyScore,error:q.ErrorType||'None'}})}}
export async function score(wav,text,lang,token){const f=new FormData();f.append('audio',wav,'voz.wav');f.append('text',text);f.append('lang',lang);const r=await fetch(SPEECH.url,{method:'POST',body:f,headers:token?{Authorization:'Bearer '+token}:{}});if(!r.ok)throw Error(r.status);return read(await r.json())}
