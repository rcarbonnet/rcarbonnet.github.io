# Portfolio – Robin Carbonnet

Portfolio personnel d'un étudiant en 2ᵉ année de BUT Informatique (IUT du Limousin, Limoges).
Site statique en **HTML, CSS et JavaScript purs**, sans framework ni outil de build, hébergé sur GitHub Pages.

**Deux apparences**, pour le même contenu :

- **classique** (par défaut) : fond uni, bordures fines, police système, aucun décor ;
- **course à pied** (« PERSO ») : décors en pixel art minimaliste (ciel, herbe et terre sur l'accueil, panneau
  en bois et dossards pour les projets, grandes cartes illustrées pour les passions), avec la même police que
  l'apparence classique.

| Page | Fichier | Contenu |
| --- | --- | --- |
| Présentation | `index.html` | Intro, présentation, compétences, liens vers les autres pages, contact |
| Projets | `projets.html` | Filtres, puis une carte numérotée par projet |
| Détail d'un projet | `projets/nom-du-projet.html` | En-tête du projet, informations, texte |
| En dehors du code | `en-dehors-du-code.html` | Une carte par passion (sport, cinéma, informatique) |
| Erreur | `404.html` | Page introuvable |

Deux boutons en haut à droite, indépendants l'un de l'autre :

- le bouton **PERSO** bascule entre l'apparence classique et l'apparence course à pied (sans recharger la page,
  en gardant le même endroit à l'écran) ;
- la **lune / le soleil** bascule entre le **mode jour** et le **mode nuit**. Par défaut, le site suit le réglage
  clair ou sombre de l'appareil.

Les deux choix sont mémorisés dans le navigateur du visiteur (`localStorage`, clés `apparence` et `theme`) et
conservés d'une page à l'autre. Sans JavaScript, le site s'affiche en apparence classique et reste utilisable.

> L'ancienne version pixel art est conservée dans le dossier `_course/`, **non publié** (il commence par `_`),
> à titre d'archive. Ses sprites ont été copiés dans `img/pixel/` (sa police pixel Tiny5 n'est plus utilisée).
> Un ancien choix « version pixel » enregistré par cette version est repris automatiquement.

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
css/style.css              Apparence classique (base de tout le site) ; couleurs et polices au début
css/course.css             Apparence course à pied : ne s'applique que si <html data-style="course">
js/main.js                 Apparence, jour/nuit, menu mobile, filtres
img/pixel/                 Sprites pixel art (coureur, chaussure, nuages, épingle, passions…)
img/image projets/         Images des projets (nom commençant par celui du projet)
favicon.svg                Icône de l'onglet
_course/                   Archive de l'ancienne version pixel art (non publiée)
_config.yml                Réglages de GitHub Pages (fichiers à ne pas publier)
```

### Comment fonctionnent les deux apparences

- Les liens vers les CSS et le JS portent un numéro de version (`style.css?v=7`, `main.js?v=7`…). Après une
  modification de ces fichiers, augmente-le dans les 5 pages (rechercher / remplacer `?v=7`) : sinon, certains
  visiteurs garderaient l'ancienne version en cache pendant quelques minutes.
- Chaque page porte `data-style="sobre"` sur la balise `<html>`. Un petit script dans le `<head>` le remplace
  par `"course"` avant l'affichage si le visiteur a choisi la course à pied : pas de flash de la mauvaise apparence.
- `css/style.css` est toujours chargé ; `css/course.css` aussi, mais toutes ses règles commencent par
  `html[data-style="course"]` : il n'agit que dans l'apparence course à pied.
- Le **contenu HTML est unique**. Les décors (ciel, terre, bois, dossards, chaussures) sont faits en CSS
  à partir des classes existantes. Seuls quelques éléments purement décoratifs sont ajoutés dans les pages
  (le petit coureur `<span class="coureur">`, masqué en apparence classique).
- Le coureur de l'accueil ne court qu'une fois (1,6 s). Si le visiteur a demandé à réduire les animations,
  il n'y a aucune animation : le nom s'affiche directement.

---

## 3. Ajouter un projet

Rien à faire de spécial pour l'apparence course à pied : la même carte et la même page de projet servent aux
deux apparences (la carte devient automatiquement un dossard, avec le numéro et la couleur du projet).

Un projet apparaît à **3 endroits**, tous à mettre à jour à la main.

### a) La page du projet

1. Copie `projets/_modele.html` dans le dossier `projets/`, **sans le `_`** :
   par ex. `projets/gestion-bibliotheque.html`.
2. Remplace tous les textes d'exemple : titre (dans `<title>`, `<h1>` et les balises `og:`), résumé,
   type, date, durée, équipe, rôle, technologies, compétences, liens et texte
   (Contexte, Mon rôle, Fonctionnalités, Difficultés et solutions, Ce que j'ai appris).
3. Reprends le **même numéro** et la **même couleur** (`--couleur-projet`) que sur la page Projets.
4. **Supprime la ligne** `<meta name="robots" content="noindex" />`.
5. Images : voir ci-dessous. Si le projet n'a pas d'image, supprime la ligne `og:image`.

### Ajouter des images à un projet

Chaque page de projet se termine par une section **« Images du projet »** (message « Images à venir » tant
qu'elle est vide).

1. Place les images dans le dossier `img/image projets/`, en commençant leur nom par celui du projet :
   `sutom-menu.png`, `sutom-en-jeu.png`… (de préférence 1600 px de large au plus, pour que la page reste
   légère).
2. Dans la page du projet, ajoute un `<li>` par image dans `<ul class="galerie …">` (le modèle est en
   commentaire juste au-dessus de la section ; `projets/sutom.html` sert d'exemple) : chemin de l'image
   (l'espace du nom du dossier s'écrit `%20` : `../img/image%20projets/sutom-menu.png`), texte `alt` qui décrit
   ce qu'elle montre, dimensions réelles (`width`, `height`) et légende facultative.

Les images s'affichent en entier, sans recadrage ; un clic ouvre l'image en grand. Le message « Images à venir »
disparaît tout seul.

### b) La carte dans `projets.html`

Copie le **modèle de carte projet** (en commentaire dans `projets.html`, juste avant les sections) dans la liste
`<ul class="card-grid …">` de la bonne section, puis adapte :

- `data-type="academique"` ou `"personnel"` ;
- `data-competences="C1 C4"` : les codes séparés par des espaces (c'est ce qu'utilisent les filtres) ;
- `style="--couleur-projet: #2c4bb3"` : la couleur du projet, différente pour chaque projet (pastille en
  apparence classique, fond du dossard en course à pied ; choisis une couleur assez foncée, du texte blanc y
  est posé — des idées de couleurs sont données dans le commentaire) ;
- le numéro **sur 3 chiffres** (`001`, `002`…), le titre, le lien `projets/gestion-bibliotheque.html`, le résumé,
  les technologies (affichées en apparence classique, pas sur le dossard) et les compétences ;
- `carte-projet-quoi` : ce qu'est le projet en quelques mots (« Implémentation du jeu SUTOM en Python »),
  écrite sur le dossard, sous le numéro. Reprends la même phrase dans l'en-tête de la page du projet.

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
  L'attribut `data-pixel` choisit l'illustration de l'apparence course à pied :
  `course`, `cinema`, `ordi`, `velo` ou `manette`.
- **Couleurs** : variables au début de `css/style.css` (classique) et de `css/course.css` (course à pied :
  ciel, terre, bois…). Chaque couleur s'écrit `light-dark(couleur du mode jour, couleur du mode nuit)`.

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
| Remplacer `tel:+33TODO` et `TODO 06 00 00 00 00` par le numéro de téléphone | `index.html`, section Contact |
| Déposer le CV sous le nom `cv.pdf` à la racine | — |
| Remplacer les textes provisoires des passions, écrire ceux de « Vélo » et « Jeux vidéo » (ou supprimer ces blocs) | `en-dehors-du-code.html` |
| Relire le texte de présentation | `index.html` |
| Ajuster le niveau de chaque compétence et ajouter les technologies associées | `index.html`, section Compétences |
| Ajouter les premiers projets (voir section 3) | `projets/`, `projets.html`, `index.html` |

