# Babitecture — appli e-commerce

Appli mobile-first Next.js + Firebase pour Babitecture (poupées et doudous
afrovintages). Vitrine, panier, commande par formulaire (pas de paiement en
ligne pour l'instant) et espace admin pour gérer les produits.

## 1. Créer le projet Firebase

1. Va sur [console.firebase.google.com](https://console.firebase.google.com) et clique **Ajouter un projet**.
2. Nomme-le par exemple `babitecture-app`, désactive Google Analytics si tu n'en as pas besoin (pas indispensable ici).
3. Une fois le projet créé, dans le menu de gauche : **Créer une application** → icône `</>` (Web) → nomme-la `babitecture-web` → **Ne coche pas** Firebase Hosting (on déploie sur Vercel, comme tes autres projets).
4. Firebase t'affiche un bloc `firebaseConfig` : copie ces valeurs, tu en auras besoin à l'étape 3.

### Activer Firestore

1. Menu de gauche → **Firestore Database** → **Créer une base de données**.
2. Choisis une région proche (`eur3` / Europe) → mode **production**.
3. Une fois créée, va dans l'onglet **Règles** et colle le contenu du fichier `firestore.rules` fourni dans ce projet, puis **Publier**.

### Activer l'authentification (pour l'admin)

1. Menu de gauche → **Authentication** → **Get started**.
2. Onglet **Sign-in method** → active **E-mail/Mot de passe**.
3. Onglet **Users** → **Ajouter un utilisateur** → mets ton adresse e-mail et un mot de passe. C'est ce compte qui te servira à te connecter sur `/admin`.

## 2. Installer le projet en local

```bash
npm install
cp .env.local.example .env.local
```

Ouvre `.env.local` et colle les valeurs de ton `firebaseConfig` (étape 1, point 4) :

```
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...
```

## 3. Importer les produits de départ (optionnel)

Pour démarrer avec les 9 produits déjà présents sur le vrai site plutôt que de tout retaper à la main :

```bash
npm run seed
```

Tu peux aussi tout gérer depuis `/admin` sans lancer ce script.

## 4. Lancer en local

```bash
npm run dev
```

Ouvre [http://localhost:3000](http://localhost:3000) — boutique et panier accessibles directement.
Va sur [http://localhost:3000/admin](http://localhost:3000/admin) et connecte-toi avec le compte créé dans Firebase Authentication pour gérer les produits.

## 5. Déployer sur Vercel

Comme pour `liste-courses-foyer` :

1. Pousse le projet sur un repo GitHub.
2. Sur [vercel.com](https://vercel.com) → **New Project** → importe le repo.
3. Dans **Environment Variables**, ajoute les 6 variables `NEXT_PUBLIC_FIREBASE_*` (mêmes valeurs que ton `.env.local`).
4. Déploie.

## Structure du projet

```
src/
  app/
    page.js                 accueil
    boutique/page.js        catalogue filtrable
    produit/[id]/page.js    fiche produit
    panier/page.js          panier (persisté en localStorage)
    commande/page.js        formulaire de commande -> Firestore "orders"
    admin/
      login/page.js         connexion Firebase Auth
      page.js                liste des produits
      produits/nouveau/     création
      produits/[id]/        édition
  components/                UI partagée (Header, nav, cartes, formulaire produit)
  lib/
    firebase.js              init Firebase (Firestore + Auth)
    products.js               CRUD produits
    orders.js                  création de commande
scripts/seed.mjs              import des produits de départ
firestore.rules                règles de sécurité à coller dans la console
```

## Prochaines étapes possibles

- Ajouter Firebase Storage pour uploader les vraies photos des poupées depuis `/admin` (actuellement : champ URL manuel, ou vignette générée si vide).
- Ajouter Stripe Checkout quand tu voudras encaisser en ligne (le formulaire de commande actuel enregistre juste la demande dans Firestore, à toi de confirmer par e-mail/téléphone).
- Notification e-mail automatique à Jessica à chaque nouvelle commande (Firebase Functions + un service comme Resend).
