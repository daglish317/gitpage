# Portfolio

Portfolio personnel statique (HTML, CSS, JavaScript) prêt à être publié sur **GitHub Pages**.

## Aperçu

- Page unique avec sections : Accueil, À propos, Compétences, Projets, Contact
- Design responsive (mobile / tablette / desktop)
- Animations légères au scroll
- Aucune dépendance à installer (icônes et polices chargées via CDN)

## Personnalisation

Avant de publier, remplace les informations de placeholder :

1. **Nom et textes** : dans `index.html`, remplace `Lionnel`, la description, la localisation, etc.
2. **Email** : remplace `ton.email@example.com` dans `index.html` et dans `script.js` (variable `destination`).
3. **Liens** : remplace `https://github.com/ton-pseudo` et `https://www.linkedin.com/in/ton-pseudo` par tes vrais liens.
4. **Projets** : modifie les cartes dans la section `#projets` (titre, description, tags, lien GitHub).
5. **Photo (optionnel)** : remplace le bloc `.avatar-placeholder` dans `index.html` par une balise `<img>`.

## Mise en ligne sur GitHub Pages

1. Crée un dépôt GitHub (par exemple `portfolio` ou `ton-pseudo.github.io`).
2. Ajoute les fichiers et pousse-les sur la branche `main` :

   ```bash
   git init
   git add .
   git commit -m "Initial commit: portfolio"
   git branch -M main
   git remote add origin https://github.com/<ton-pseudo>/<nom-du-repo>.git
   git push -u origin main
   ```

3. Dans GitHub : **Settings** → **Pages** → **Build and deployment** :
   - Source : *Deploy from a branch*
   - Branch : `main` / `/ (root)`
4. Enregistre. Ton site sera disponible après quelques instants à l'adresse indiquée par GitHub.

> Astuce : si le dépôt s'appelle exactement `<ton-pseudo>.github.io`, le site sera publié directement à la racine `https://<ton-pseudo>.github.io/`.

## Structure

```text
.
├── index.html   # Contenu de la page
├── style.css    # Styles
├── script.js    # Interactions (menu, animations, formulaire)
└── README.md
```
