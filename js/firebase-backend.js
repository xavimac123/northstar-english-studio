// Conexión con Firebase. js/firebase.js se genera con tools/build-firebase.mjs.
import * as F from './firebase.js';
export default async function(cfg,native,opt={}){const app=F.initializeApp(cfg,opt.app),auth=F.initializeAuth(app,{persistence:[F.indexedDBLocalPersistence,F.browserLocalPersistence],...(native?{}:{popupRedirectResolver:F.browserPopupRedirectResolver})}),db=F.getFirestore(app);opt.setup?.(F,auth,db);
 const root=u=>F.doc(db,'users',u),part=(u,k)=>F.doc(db,'users',u,'d',k),prov=()=>{const p=new F.GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});return p};
 const cred=async()=>F.GoogleAuthProvider.credential(await native.googleToken());
 return{onUser:f=>F.onAuthStateChanged(auth,u=>f(u?{uid:u.uid,email:u.email}:null)),current:()=>auth.currentUser&&{uid:auth.currentUser.uid,email:auth.currentUser.email},
  async signIn(){return native?F.signInWithCredential(auth,await cred()):F.signInWithPopup(auth,prov())},
  async reauth(){const u=auth.currentUser;return native?F.reauthenticateWithCredential(u,await cred()):F.reauthenticateWithPopup(u,prov())},
  async signOut(){await native?.googleOut?.();return F.signOut(auth)},
  async revs(u){const s=await F.getDoc(root(u));return s.exists()?s.data().v||{}:{}},
  async pull(u,ks){const r={};await Promise.all(ks.map(async k=>{const s=await F.getDoc(part(u,k));if(s.exists())r[k]=s.data().j}));return r},
  // Sube solo si nadie cambió esas partes mientras tanto; si no, devuelve null y se vuelve a combinar.
  push:(u,parts,rev)=>F.runTransaction(db,async t=>{const s=await t.get(root(u)),v=s.exists()?{...s.data().v}:{},out={};for(const k in parts){if((v[k]||0)!==(rev[k]||0))return null;out[k]=v[k]=(v[k]||0)+1}for(const k in parts)t.set(part(u,k),{j:parts[k],r:out[k]});t.set(root(u),{v,t:F.serverTimestamp()});return out}),
  async remove(u){const q=await F.getDocs(F.collection(db,'users',u,'d')),b=F.writeBatch(db);q.forEach(d=>b.delete(d.ref));b.delete(root(u));await b.commit();await native?.googleOut?.();await F.deleteUser(auth.currentUser)}}}
