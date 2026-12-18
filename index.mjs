import {
  produits,
  nomsProduits,
  produitsEnRupture,
  trouverProduit,
  valeurStock,
  produitsParCategorie
} from './catalogue.mjs';
console.log('Noms :', nomsProduits(produits));
console.log('En rupture :',nomsProduits(produitsEnRupture(produits)));

console.log('Produit trouvé :',trouverProduit(produits, 'savon'));

console.log('Recherche inconnue :',trouverProduit(produits, 'lait'));

console.log('Valeur du stock :',valeurStock(produits), 'FCFA');

console.log('Épicerie :', nomsProduits(produitsParCategorie(produits, 'Épicerie')));