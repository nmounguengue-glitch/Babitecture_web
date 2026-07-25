import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
} from "firebase/firestore";
import { db } from "./firebase";

const productsRef = collection(db, "products");

// Champs attendus d'un produit :
// name, sub, category ("dolls" | "doudous" | "ready" | "keychain"),
// price (nombre ou null si "sur devis"), tag (string ou null),
// description, imageUrl (string ou null), inStock (bool), createdAt

export async function getAllProducts() {
  const q = query(productsRef, orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function getProduct(id) {
  const snap = await getDoc(doc(db, "products", id));
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() };
}

export async function createProduct(data) {
  return addDoc(productsRef, { ...data, createdAt: Date.now() });
}

export async function updateProduct(id, data) {
  return updateDoc(doc(db, "products", id), data);
}

export async function deleteProduct(id) {
  return deleteDoc(doc(db, "products", id));
}
