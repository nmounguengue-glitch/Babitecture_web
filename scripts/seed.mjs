// Remplit Firestore avec les produits actuels du site pour démarrer.
// Usage : npm run seed  (après avoir rempli .env.local)
import { config } from "dotenv";
import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc } from "firebase/firestore";

config({ path: ".env.local" });

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const products = [
  { name: "Aïcha", sub: "en bogolan", category: "dolls", price: 75, tag: "Best seller", skin: "#7A4B29", fabricA: "#2A2740", fabricB: "#F7F0E3", hairColor: "#241C15", inStock: true, description: "Poupée doudou à l'afro en laine tout doux, sapée de sa robe en bogolan indigo. 3-6 ans." },
  { name: "Kiran", sub: "babiboy en wax", category: "dolls", price: 75, tag: null, skin: "#6B4226", fabricA: "#C9A227", fabricB: "#C1602C", hairColor: "#241C15", inStock: true, description: "Babiboy à l'afro tout doux, sapé de son ensemble en wax. 3-6 ans." },
  { name: "Aya", sub: "prête à livrer", category: "ready", price: 74.90, tag: "Épuisée", skin: "#A9744F", fabricA: "#C9A227", fabricB: "#9C4A20", hairColor: "#241C15", inStock: false, description: "Livrée en 72h. Victime de son succès — de retour bientôt." },
  { name: "Karukera", sub: "prête à livrer", category: "ready", price: 89.90, tag: "Épuisée", skin: "#D8A873", fabricA: "#2A2740", fabricB: "#F7F0E3", hairColor: "#3E2A18", inStock: false, description: "Livrée en 72h. Victime de son succès — de retour bientôt." },
  { name: "Fatoumata", sub: "prête à livrer", category: "ready", price: 54.90, tag: "Livrée en 72h", skin: "#7A4B29", fabricA: "#C1602C", fabricB: "#F7F0E3", hairColor: "#241C15", inStock: true, description: "En stock, prête à partir. Livraison en 72h." },
  { name: "Maïmouna", sub: "prête à livrer", category: "ready", price: 54.90, tag: "Livrée en 72h", skin: "#C48A5B", fabricA: "#2A2740", fabricB: "#C9A227", hairColor: "#241C15", inStock: true, description: "En stock, prête à partir. Livraison en 72h." },
  { name: "Rokia", sub: "prête à livrer", category: "ready", price: 54.90, tag: "Épuisée", skin: "#9C6B3E", fabricA: "#C1602C", fabricB: "#C9A227", hairColor: "#241C15", inStock: false, description: "Livrée en 72h. Victime de son succès — de retour bientôt." },
  { name: "Imany", sub: "babidoudou bogolan blanc", category: "doudous", price: null, tag: "Nouveauté", skin: "#EFE4CC", fabricA: "#2A2740", fabricB: "#F7F0E3", hairColor: "#F7F0E3", inStock: true, description: "Une amie toute douce pour rassurer dès la naissance, habillée de bogolan blanc." },
  { name: "Porte-clé Babifam", sub: "porte-bonheur", category: "keychain", price: 20, tag: null, skin: "#C9A227", inStock: true, description: "Un porte-clé porte-bonheur, pour tous les âges." },
];

async function run() {
  const ref = collection(db, "products");
  for (const p of products) {
    await addDoc(ref, { ...p, createdAt: Date.now() });
    console.log(`Ajouté : ${p.name}`);
  }
  console.log(`${products.length} produits importés.`);
  process.exit(0);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
