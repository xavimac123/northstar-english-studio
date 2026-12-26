export {initializeApp} from 'firebase/app';
export {initializeAuth,indexedDBLocalPersistence,browserLocalPersistence,browserPopupRedirectResolver,GoogleAuthProvider,signInWithPopup,signInWithCredential,reauthenticateWithPopup,reauthenticateWithCredential,onAuthStateChanged,signOut,deleteUser,connectAuthEmulator} from 'firebase/auth';
export {getFirestore,doc,collection,getDoc,getDocs,runTransaction,writeBatch,serverTimestamp,connectFirestoreEmulator} from 'firebase/firestore/lite';
