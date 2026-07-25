import { collection, addDoc } from "firebase/firestore";
import { db } from "./firebase";

// Une commande = { customer: {name, email, phone, address}, items: [{id,name,price,qty}], total, createdAt, status }
export async function createOrder({ customer, items, total }) {
  return addDoc(collection(db, "orders"), {
    customer,
    items,
    total,
    status: "nouvelle",
    createdAt: Date.now(),
  });
}
