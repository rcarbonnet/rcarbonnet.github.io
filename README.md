# Portfolio – Robin Carbonnet

Portfolio personnel d'un étudiant en 2ᵉ année de BUT Informatique (IUT du Limousin, Limoges).
Site statique en **HTML, CSS et JavaScript purs**, sans framework ni outil de build, hébergé sur GitHub Pages.

**Apparence** : sobre (fond uni, bordures fines, police système, aucun décor).

| Page | Fichier | Contenu |
| --- | --- | --- |
| Présentation | `index.html` | Intro, présentation, compétences, liens vers les autres pages, contact |
| Projets | `projets.html` | Filtres, puis une carte numérotée par projet |
| Détail d'un projet | `projets/nom-du-projet.html` | En-tête du projet, informations, texte |
| En dehors du code | `en-dehors-du-code.html` | Une carte par passion (sport, cinéma, informatique) |
| Erreur | `404.html` | Page introuvable |

Un bouton en haut à droite bascule entre le **mode jour** et le **mode nuit**. Par défaut, le site suit le réglage
clair ou sombre de l'appareil ; le choix du visiteur est mémorisé dans son navigateur.

> **Deuxième apparence à venir (univers course à pied)** : l'ancienne version pixel art est rangée dans le
> dossier `_course/` (pages, CSS, JS, sprites et police Tiny5). Ce dossier n'est **pas publié** (il commence
> par `_`) et sert de point de départ pour ajouter plus tard cette deuxième apparence au site.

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
index.html                 Présentation
projets.html               Projets (filtres + cartes de projet)
projets/_modele.html       Modèle de page projet (jamais publié)
en-dehors-du-code.html     Passions
404.html                   Page d'erreur
css/style.css              Tous les styles ; couleurs et polices au début du fichier
js/main.js                 Jour/nuit, menu mobile, filtres, formulaire
img/projets/               Captures d'écran des projets
favicon.svg                Icône de l'onglet
_course/                   Ancienne version pixel art « course à pied » (non publiée)
_config.yml                Réglages de GitHub Pages (fichiers à ne pas publier)
```

---

## 3. Ajouter un projet

Un projet apparaît à **3 endroits**, tous à mettre à jour à la main.

### a) La page du projet

1. Copie `projets/_modele.html` dans le dossier `projets/`, **sans le `_`** :
   par ex. `projets/gestion-bibliotheque.html`.
2. Remplace tous les textes d'exemple : titre (dans `<title>`, `<h1>` et les balises `og:`), résumé,
   type, date, durée, équipe, rôle, technologies, compétences, liens et texte
   (Contexte, Mon rôle, Fonctionnalités, Difficultés et solutions, Ce que j'ai appris).
3. Reprends le **même numéro** et la **même couleur** (`--couleur-projet`) que sur la page Projets.
4. **Supprime la ligne** `<meta name="robots" content="noindex" />`.
5. (Optionnel) Place une capture d'écran dans `img/projets/` et indique son nom dans la balise `<img>`.
   Sinon, supprime la balise `<img class="projet-image" …>` et la ligne `og:image`.

### b) La carte dans `projets.html`

Copie le **modèle de carte projet** (en commentaire dans `projets.html`, juste avant les sections) dans la liste
`<ul class="card-grid …">` de la bonne section, puis adapte :

- `data-type="academique"` ou `"personnel"` ;
- `data-competences="C1 C4"` : les codes séparés par des espaces (c'est ce qu'utilisent les filtres) ;
- `style="--couleur-projet: #2c4bb3"` : la couleur de la pastille, différente pour chaque projet
  (des idées de couleurs sont données dans le commentaire) ;
- le numéro, le titre, le lien `projets/gestion-bibliotheque.html`, le résumé, les technologies et les compétences.

La carte vide « Projets à venir » de la section **disparaît toute seule** dès qu'elle contient un projet,
et le compteur se met à jour automatiquement.

### c) Dans les cartes de compétences de l'accueil

Dans `index.html`, pour chaque compétence mobilisée, ajoute dans la liste « Projets » de la carte :

```html
<li><a href="projets/gestion-bibliotheque.html">Gestion de bibliothèque</a></li>
```

La puce s'ajoute toute seule, et le message « Aucun projet pour le moment » disparaît.

---

## 4. Modifier le contenu

Tout se fait directement dans les fichiers HTML.

- **Profil** (`index.html`) : accroche, texte de présentation, âge, école… Les liens GitHub, LinkedIn et e-mail
  apparaissent dans **chaque page** (intro, contact, pied de page) : utilise la fonction
  *Rechercher / Remplacer dans les fichiers* de ton éditeur (Ctrl+Maj+H dans VS Code) pour tout changer d'un coup.
- **CV** : dépose le fichier à la racine sous le nom `cv.pdf`.
- **Compétences** (`index.html`) : pour chaque carte, ajuste « Niveau 2 »
  et ajoute les technologies associées sous la forme `<li class="tag">Java</li>`.
  Ne modifie pas les codes et intitulés : ils reprennent le référentiel du BUT.
- **Passions** (`en-dehors-du-code.html`) : les textes actuels sont **provisoires**. Pour ajouter une passion,
  copie un bloc `<li>…</li>` de la liste `passions` et change l'icône, le numéro, le titre et le texte.
- **Couleurs** : variables au début de `css/style.css`. Chaque couleur s'écrit
  `light-dark(couleur du mode jour, couleur du mode nuit)`.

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
> (`README.md`, `PROMPT_CLAUDE_CODE.md`, `direction_artistique_portfolio.md`) ne sont pas publiés.

---

## 6. Ce qu'il reste à faire (TODO)

Recherche `TODO` dans le dossier pour retrouver chaque endroit.

| À faire | Où |
| --- | --- |
| Remplacer `https://www.linkedin.com/in/TODO-profil` par l'URL du profil LinkedIn | toutes les pages (rechercher / remplacer) |
| Remplacer `TODO@exemple.fr` par l'adresse e-mail | toutes les pages (rechercher / remplacer) |
| Créer un formulaire sur [formspree.io](https://formspree.io) et remplacer `TODO_FORMSPREE_ID` par son identifiant (la partie après `/f/`) | `index.html`, section Contact |
| Déposer le CV sous le nom `cv.pdf` à la racine | — |
| Remplacer les textes provisoires des passions | `en-dehors-du-code.html` |
| Relire le texte de présentation | `index.html` |
| Ajuster le niveau de chaque compétence et ajouter les technologies associées | `index.html`, section Compétences |
| Ajouter les premiers projets (voir section 3) | `projets/`, `projets.html`, `index.html` |

Tant que l'identifiant Formspree n'est pas renseigné, le formulaire n'envoie rien et invite à écrire par e-mail.
