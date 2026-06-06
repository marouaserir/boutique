Rose_Couture

Mini site e-commerce universitaire pour une boutique de vêtements femme.

Structure :
- index.html
- content/inscription.html
- content/connexion.html
- content/produits.html
- content/panier.html
- content/commande.html
- style/main.css
- style/accueil.css
- style/auth.css
- style/produits.css
- style/commande.css
- javascript/main.js
- javascript/auth.js
- javascript/inscription.js
- javascript/produits.js
- javascript/panier.js
- javascript/commande.js
- produits.json

Fonctionnalités :
- Page d'accueil responsive avec bannière et produits vedettes
- Inscription avec validation RegEx et retours visuels
- Authentification simulée avec utilisateurs JavaScript et localStorage
- Catalogue produit dynamique depuis un tableau JavaScript dans javascript/produits-data.js
- Recherche, filtre par catégorie, tri par prix, ajout au panier
- Panier client géré côté front-end avec modification quantité et suppression
- Page de commande avec résumé du panier, formulaire client et validation

Prérequis :
- Servir le projet via un serveur local pour permettre le chargement JSON (fetch)

Exemple de commandes :
- Python 3 : python -m http.server 8000
- Node.js : npx http-server .

Utilisateurs de test :
- admin@gmail.com / Admin123
- user@gmail.com / User123
