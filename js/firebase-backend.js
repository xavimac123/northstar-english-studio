// Conexión con Firebase. js/firebase.js se genera con tools/build-firebase.mjs.
import * as F from './firebase.js';
const CH=900000;
const pool=async(n,f,step)=>{let i=0,ok=0;await Promise.all(Array.from({length:Math.min(4,n)},async()=>{while(i<n){const k=i++;for(let t=0;;t++)try{await f(k);break}catch(e){if(t>1||/permission/.test(e?.code||''))throw e;await new Promise(r=>setTimeout(r,1500*(t+1)))}step?.(++ok/n)}}))};
export default async function(cfg,native,opt={}){const app=F.initializeApp(cfg,opt.app),auth=F.initializeAuth(app,{persistence:[F.indexedDBLocalPersistence,F.browserLocalPersistence],...(native?{}:{popupRedirectResolver:F.browserPopupRedirectResolver})}),db=F.getFirestore(app);opt.setup?.(F,auth,db);
 const root=u=>F.doc(db,'users',u),part=(u,k)=>F.doc(db,'users',u,'d',k),deck=(u,k)=>F.doc(db,'users',u,'m',k),piece=(u,k,i)=>F.doc(db,'users',u,'m',k,'p',String(i)),prov=()=>{const p=new F.GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});return p};
 const cred=async()=>F.GoogleAuthProvider.credential(await native.googleToken());
 return{onUser:f=>F.onAuthStateChanged(auth,u=>f(u?{uid:u.uid,email:u.email}:null)),current:()=>auth.currentUser&&{uid:auth.currentUser.uid,email:auth.currentUser.email},
  async signIn(){return native?F.signInWithCredential(auth,await cred()):F.signInWithPopup(auth,prov())},
  async reauth(){const u=auth.currentUser;return native?F.reauthenticateWithCredential(u,await cred()):F.reauthenticateWithPopup(u,prov())},
  async signOut(){await native?.googleOut?.();return F.signOut(auth)},
  async revs(u){const s=await F.getDoc(root(u));return s.exists()?s.data().v||{}:{}},
  async pull(u,ks){const r={};await Promise.all(ks.map(async k=>{const s=await F.getDoc(part(u,k));if(s.exists())r[k]=s.data().j}));return r},
  // Sube solo si nadie cambió esas partes mientras tanto; si no, devuelve null y se vuelve a combinar.
  push:(u,parts,rev)=>F.runTransaction(db,async t=>{const s=await t.get(root(u)),v=s.exists()?{...s.data().v}:{},out={};for(const k in parts){if((v[k]||0)!==(rev[k]||0))return null;out[k]=v[k]=(v[k]||0)+1}for(const k in parts)t.set(part(u,k),{j:parts[k],r:out[k]});t.set(root(u),{v,t:F.serverTimestamp()});return out}),
   // Un mazo es un solo bloque de bytes (tarjetas y, detrás, el archivo con los audios) partido en documentos.
  async deckPut(u,id,blob,c,step){const n=Math.ceil(blob.size/CH);if(n>400)throw Error('grande');await F.deleteDoc(deck(u,id));await pool(n,async i=>F.setDoc(piece(u,id,i),{b:F.Bytes.fromUint8Array(new Uint8Array(await blob.slice(i*CH,(i+1)*CH).arrayBuffer()))}),step);await F.setDoc(deck(u,id),{n,c,s:blob.size})},
  async deckGet(u,id,step){const s=await F.getDoc(deck(u,id));if(!s.exists())return null;const {n,c,s:size}=s.data(),out=[];await pool(n,async i=>{const d=await F.getDoc(piece(u,id,i));if(!d.exists())throw Error('incompleto');out[i]=d.data().b.toUint8Array()},step);const blob=new Blob(out);if(blob.size!==size)throw Error('incompleto');return{blob,c}},
  async deckDel(u,id){const s=await F.getDoc(deck(u,id));if(!s.exists())return;await F.deleteDoc(deck(u,id));await pool(s.data().n,i=>F.deleteDoc(piece(u,id,i)))},
  async remove(u){for(const d of (await F.getDocs(F.collection(db,'users',u,'m'))).docs)await this.deckDel(u,d.id);const q=await F.getDocs(F.collection(db,'users',u,'d')),b=F.writeBatch(db);q.forEach(d=>b.delete(d.ref));b.delete(root(u));await b.commit();await native?.googleOut?.();await F.deleteUser(auth.currentUser)}}}
