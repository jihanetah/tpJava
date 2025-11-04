// 1. Définir une liste de produits (nom, prix, date d’expiration)
const produits = [
  { nom: "Lait", prix: 10, expireLe: "2025-12-01" },
  { nom: "Yaourt", prix: 5, expireLe: "2024-01-01" },
  { nom: "Jus", prix: 8, expireLe: "2026-02-15" },
];

// 2. Date du jour
const aujourdHui = new Date();

// 3. Filtrer les produits non expirés
const valides = produits.filter(p => new Date(p.expireLe) > aujourdHui);

// 4. Calculer la somme totale des produits valides
const total = valides.reduce((somme, p) => somme + p.prix, 0);

// 5. Afficher le résultat formaté
console.log("📦 Produits non expirés :");
valides.forEach(p => {
  console.log(`- ${p.nom} : ${p.prix} DH (Expire le ${p.expireLe})`);
});

console.log(`\n💰 Somme totale : ${total} DH`);
