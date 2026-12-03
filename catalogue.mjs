export const produits = [
{ nom: 'ordinateur', prix: 350000, stock: 10 },
{  nom: 'telephone', prix: 75000, stock: 8 },
{  nom: 'airpods', prix: 8000, stock: 9  },
{  nom: 'ecouteurs filaires', prix: 1000, stock:34 },
{  nom: 'casque', prix: 5000, stock: 0 },
{  nom: 'chargeur', prix: 2000, stock: 1  },

];
produits.map((p) => p.nom);
produits.filter((p) => p.stock ===0);
produits.find((p) => p.nom === 'savon');
export const valeurStock = produits.reduce(
(accumulateur,p)=> accumulateur+(p.prix ,p.stock),0);
import { produits, prixStock }
from './catalogue.mjs'
console.log(prixTotal(produits));
