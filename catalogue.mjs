export const produits = [
  { id: 1, nom: 'Riz brisé 25 kg', prix: 17500, stock: 12, categorie: 'Céréales' },
  { id: 2, nom: 'Mil 1 kg', prix: 500, stock: 80, categorie: 'Céréales' },
  { id: 3, nom: "Huile d'arachide 5 L", prix: 6500, stock: 0, categorie: 'Épicerie' },
  { id: 4, nom: 'Sucre 1 kg', prix: 900, stock: 45, categorie: 'Épicerie' },
  { id: 5, nom: 'Thé vert 250 g', prix: 1250, stock: 30, categorie: 'Épicerie' },
  { id: 6, nom: 'Savon Koulikoro', prix: 250, stock: 0, categorie: 'Hygiène' }
];

export const nomsProduits = (liste) => liste.map((p) => p.nom);

export const produitsEnRupture = (liste) => liste.filter((p) => p.stock === 0);

export const trouverProduit = (liste, Savon) =>
  liste.find((p) => p.nom.toLowerCase().includes(Savon.toLowerCase()));

export const valeurStock = (liste) =>
  liste.reduce((total, p) => total + p.prix * p.stock, 0);

export const produitsParCategorie = (liste, categorie) =>
  liste.filter((p) => p.categorie === categorie);