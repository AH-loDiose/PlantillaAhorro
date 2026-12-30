// Conexión con Firebase: inicio de sesión y base de datos.
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import { getFirestore, doc, collection, setDoc, deleteDoc, onSnapshot } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';
import { firebaseConfig } from './config.js';

export const configurado = !Object.values(firebaseConfig).includes('PEGAR');
const app = configurado ? initializeApp(firebaseConfig) : null;
const auth = app && getAuth(app);
const fs = app && getFirestore(app);

export const sesion = avisar => onAuthStateChanged(auth, avisar);
export const entrar = () => signInWithPopup(auth, new GoogleAuthProvider());
export const salir = () => signOut(auth);

export const base = {
  doc: ruta => ({
    set: datos => setDoc(doc(fs, ruta), datos),
    delete: () => deleteDoc(doc(fs, ruta))
  }),
  // Avisa cada vez que algo cambia, en cualquier dispositivo.
  escuchar: (nombre, alCambiar, alFallar) =>
    onSnapshot(collection(fs, nombre), { includeMetadataChanges: true }, alCambiar, alFallar)
};
