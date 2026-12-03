const stock ={riz:40, savon:0};

const verifierStock = (article) => 
    new Promise((resolve, reject) => {
            setTimeout(() => {
                if (stock[article] > 0) {
                    resolve(`${article} : ${stock[article]} en stock`);
                } else {
                        reject(new Error(`${article} : rupture de stock`));
                    }
                },
            1000);
        });

// Correction 1 : on passe le NOM de l'article ('riz'), pas l'objet stock
verifierStock('riz')
  .then((resultat) => console.log(resultat))
  // Correction 2 : on affiche le vrai message de l'erreur
  .catch((erreur) => console.error('Échec :', erreur.message));

verifierStock('savon')
  .then((resultat) => console.log(resultat))
  .catch((erreur) => console.error('Échec :', erreur.message));
