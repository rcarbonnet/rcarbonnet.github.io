# Portfolio – Robin Carbonnet

Portfolio personnel d'un étudiant en 2ᵉ année de BUT Informatique (IUT du Limousin, Limoges).
Site statique en **HTML, CSS et JavaScript purs**, sans framework ni outil de build, hébergé sur GitHub Pages.

- **Accueil** (`index.html`) : présentation, à propos, les six compétences du BUT, projets mis en avant, contact.
- **Projets** (`projets.html`) : filtres (type et compétence), projets académiques puis projets personnels.
- **Détail d'un projet** (`projets/nom-du-projet.html`) : une page par projet, créée à partir d'un modèle.
- **404** (`404.html`) : page d'erreur personnalisée.

---

## 1. Voir le site en local

Rien à installer. Deux possibilités :

- **Le plus simple** : double-clique sur `index.html`, il s'ouvre dans le navigateur.
- **Comme en ligne** (conseillé avant de publier) : lance un petit serveur local depuis le dossier du site,
  puis ouvre http://localhost:8000.
  - avec l'extension **Live Server** de VS Code : clic droit sur `index.html` › *Open with Live Server* ;
  - ou, si Python est installé : `python -m http.server 8000`.

> La page `404.html` ne s'affiche correctement qu'avec un serveur (ses liens commencent par `/`).

---

## 2. Organisation des fichiers

```
index.html               Accueil
projets.html             Page Projets (filtres + deux sections)
projets/_modele.html     Modèle de page projet (jamais publié)
404.html                 Page d'erreur
css/style.css            Tous les styles ; variables (couleurs, polices) au début du fichier
js/main.js               Thème clair/sombre, menu mobile, animations, filtres, formulaire
fonts/                   Polices Space Grotesk et JetBrains Mono (licence SIL OFL)
img/projets/             Captures d'écran des projets
favicon.svg              Icône de l'onglet
_config.yml              Réglages de GitHub Pages (fichiers à ne pas publier)
```

---

## 3. Ajouter un projet

Un projet apparaît à **4 endroits**, tous à mettre à jour à la main :

### a) La page du projet

1. Copie `projets/_modele.html` dans le dossier `projets/`, **sans le `_`** :
   par ex. `projets/gestion-bibliotheque.html`.
2. Remplace tous les textes d'exemple : titre (dans `<title>`, `<h1>` et les balises `og:`), résumé,
   type, date, durée, équipe, rôle, technologies, compétences, liens et texte
   (Contexte, Mon rôle, Fonctionnalités, Difficultés et solutions, Ce que j'ai appris).
3. **Supprime la ligne** `<meta name="robots" content="noindex" />`.
4. (Optionnel) Place une capture d'écran dans `img/projets/` et indique son nom dans la balise `<img>`.
   Sinon, supprime la balise `<img class="projet-image" …>` et la ligne `og:image`.

### b) La carte dans `projets.html`

Copie le **modèle de carte** (en commentaire dans `projets.html`, juste avant les sections) dans la liste
`<ul class="card-grid …">` de la bonne section, puis adapte :

- `data-type="academique"` ou `"personnel"` ;
- `data-competences="C1 C4"` : les codes séparés par des espaces (c'est ce qu'utilisent les filtres) ;
- le titre, le lien `projets/gestion-bibliotheque.html`, le résumé, la date, les technologies et les compétences.

L'état « Projets à venir » de la section **disparaît tout seul** dès qu'elle contient une carte,
et le compteur se met à jour automatiquement.

### c) Sur l'accueil (si le projet est mis en avant)

Copie la même carte, telle quelle, dans la liste de la section « Projets mis en avant » de `index.html`
(3 projets maximum conseillé). L'état « Projets à venir » de l'accueil disparaît tout seul.

### d) Dans les cartes de compétences de l'accueil

Dans `index.html`, pour chaque compétence mobilisée, ajoute dans la liste « Projets » de la carte :

```html
<li><a href="projets/gestion-bibliotheque.html">Gestion de bibliothèque</a></li>
```

Le message « Aucun projet pour le moment » disparaît tout seul.

---

## 4. Modifier le profil et les compétences

Tout se fait directement dans les fichiers HTML.

- **Profil** (`index.html`) : accroche, texte « À propos », âge, école… Les liens GitHub, LinkedIn et e-mail
  apparaissent dans **chaque page** (en-tête/hero, contact, pied de page) : utilise la fonction
  *Rechercher / Remplacer dans les fichiers* de ton éditeur (Ctrl+Maj+H dans VS Code) pour tout changer d'un coup.
- **Photo** : place-la à la racine (ex. `photo.jpg`) et suis le commentaire `TODO` dans le bloc `avatar` de `index.html`.
- **CV** : dépose le fichier à la racine sous le nom `cv.pdf`.
- **Compétences** (`index.html`, section « Compétences ») : pour chaque carte, ajuste « Niveau 2 »
  et ajoute les technologies associées sous la forme `<li class="tag">Java</li>`.
  Ne modifie pas les codes et intitulés : ils reprennent le référentiel du BUT.
- **Couleurs et polices** : variables au début de `css/style.css`. Chaque couleur s'écrit
  `light-dark(couleur-claire, couleur-sombre)`.

---

## 5. Mettre le site en ligne sur GitHub Pages

Le dépôt s'appelle `rcarbonnet.github.io` : le site sera publié à l'adresse **https://rcarbonnet.github.io**.

1. Pousse les fichiers sur la branche `main` du dépôt `rcarbonnet/rcarbonnet.github.io`.
2. Sur GitHub, ouvre le dépôt puis **Settings**.
3. Dans le menu de gauche, clique sur **Pages**.
4. Dans **Build and deployment**, choisis **Source : Deploy from a branch**,
   puis **Branch : `main`** et le dossier **`/ (root)`**, et clique sur **Save**.
5. Attends une à deux minutes (l'avancement est visible dans l'onglet **Actions**),
   puis ouvre https://rcarbonnet.github.io.

Ensuite, **chaque push sur `main` met le site à jour automatiquement**.

> Les fichiers commençant par `_` (comme `projets/_modele.html`) et ceux listés dans `_config.yml`
> (`README.md`, `PROMPT_CLAUDE_CODE.md`) ne sont pas publiés.

---

## 6. Ce qu'il reste à faire (TODO)

Recherche `TODO` dans le dossier pour retrouver chaque endroit.

| À faire | Où |
| --- | --- |
| Remplacer `https://www.linkedin.com/in/TODO-profil` par l'URL du profil LinkedIn | toutes les pages (rechercher / remplacer) |
| Remplacer `TODO@exemple.fr` par l'adresse e-mail | toutes les pages (rechercher / remplacer) |
| Créer un formulaire sur [formspree.io](https://formspree.io) et remplacer `TODO_FORMSPREE_ID` par son identifiant (la partie après `/f/`) | `index.html`, section Contact |
| Déposer le CV sous le nom `cv.pdf` à la racine | — |
| (Facultatif) Ajouter une photo | `index.html`, bloc `avatar` |
| Relire et personnaliser la phrase d'accroche et le texte « À propos » | `index.html` |
| Ajuster le niveau de chaque compétence et ajouter les technologies associées | `index.html`, section Compétences |
| Ajouter les premiers projets (voir section 3) | `projets/`, `projets.html`, `index.html` |

À vérifier : le lien GitHub (`https://github.com/rcarbonnet`) et l'adresse du site
(`https://rcarbonnet.github.io`) ont été déduits du dépôt git.

Tant que l'identifiant Formspree n'est pas renseigné, le formulaire n'envoie rien et invite à écrire par e-mail.
