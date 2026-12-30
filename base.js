// Conexión con la base de datos de Firebase.
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import { getFirestore, doc, collection, setDoc, deleteDoc, onSnapshot } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';
import { firebaseConfig } from './config.js';

// La clave viene en el link (#k=...) y se recuerda en este navegador.
const leer = () => (location.hash.match(/^#k=([A-Za-z0-9]{20,})$/) || [])[1] || '';
let k = leer();
try {
  if (k) localStorage.setItem('ahorroClave', k);
  else k = localStorage.getItem('ahorroClave') || '';
} catch (e) {}
export const clave = k;
addEventListener('hashchange', () => { if (leer() && leer() !== clave) location.reload(); });

export const configurado = !Object.values(firebaseConfig).includes('PEGAR');
const fs = configurado ? getFirestore(initializeApp(firebaseConfig)) : null;
const ruta = r => 'tableros/' + clave + '/' + r;

export const base = {
  doc: r => ({
    set: datos => setDoc(doc(fs, ruta(r)), datos),
    delete: () => deleteDoc(doc(fs, ruta(r)))
  }),
  // Avisa cada vez que algo cambia, en cualquier dispositivo.
  escuchar: (nombre, alCambiar, alFallar) =>
    onSnapshot(collection(fs, ruta(nombre)), { includeMetadataChanges: true }, alCambiar, alFallar)
};
