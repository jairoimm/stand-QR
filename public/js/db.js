import { doc, getDoc, setDoc } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";
import { db } from "./firebase-config.js";

export async function obtenerStand(standId) {
  const docRef = doc(db, "stands", standId);
  const docSnap = await getDoc(docRef);
  return docSnap.exists() ? docSnap.data() : null;
}

export async function guardarStand(standId, datos) {
  const docRef = doc(db, "stands", standId);
  await setDoc(docRef, {
    nombreNegocio: datos.nombreNegocio,
    urlResena: datos.urlResena,
    pin: datos.pin,
    activo: true,
    actualizadoEn: new Date().toISOString()
  });
}

export async function resetearStand(standId) {
  const docRef = doc(db, "stands", standId);
  await setDoc(docRef, {
    nombreNegocio: "",
    urlResena: "",
    pin: "",
    activo: false,
    actualizadoEn: new Date().toISOString()
  });
}
