# Prompt pour Claude Code – Portfolio de Robin Carbonnet

> Copie tout ce qui suit dans Claude Code, lancé dans un dossier vide.

---

## Objectif

Crée la première version de mon portfolio personnel. C'est un site statique, développé avec **Astro**, puis hébergé sur **GitHub Pages**.
Le site comporte deux parties :
1. Une **page d'accueil** sur une seule page (profil, compétences, aperçu des projets, contact).
2. Une **page Projets** plus complète, organisée en deux sections : **projets académiques**, puis **projets personnels**. Chaque projet aura sa propre page de détail.

Pour cette version, **la partie projets est vide**. Tout doit être prêt pour que je puisse ajouter un projet simplement en créant un fichier Markdown.

---

## Contenu

### Profil
- **Nom** : Robin Carbonnet
- **Âge** : 19 ans
- **Situation** : étudiant en 2ᵉ année de BUT Informatique à Limoges (IUT du Limousin)
- Phrase d'accroche : écris une proposition, que je pourrai modifier
- Liens GitHub, LinkedIn et e-mail : mets des valeurs factices, clairement marquées `TODO`
- Un bouton « Télécharger mon CV » qui pointe vers `/cv.pdf`. Le fichier n'existe pas encore, ajoute un `TODO`.
- Emplacement pour une photo : un avatar avec mes initiales « RC » en attendant

### Compétences (référentiel du BUT Informatique)
Affiche ces six compétences sous forme de cartes. Le code et l'intitulé doivent être **repris exactement** :

| Code | Intitulé |
|---|---|
| C1 | Réaliser un développement d'application |
| C2 | Optimiser des applications |
| C3 | Administrer des systèmes |
| C4 | Gérer des données |
| C5 | Conduire un projet |
| C6 | Collaborer |

Pour chaque carte :
- le code (C1…C6), l'intitulé et une icône ;
- une description courte (1 ou 2 phrases) que tu rédiges à partir du référentiel du BUT Informatique ;
- un champ `niveau` (laisse « Niveau 2 » par défaut, je le corrigerai) ;
- une liste de « technologies associées » vide pour l'instant ;
- la liste des projets qui mobilisent cette compétence. Elle est **calculée automatiquement** à partir du champ `competences` des fiches projet. Si aucun projet ne la mobilise, affiche « Aucun projet pour le moment ».

Range ces données dans `src/data/competences.json` (ou `.ts`), pas en dur dans les composants.

### Projets (vides pour l'instant)
- Utilise une **content collection** Astro : `src/content/projets/`, avec un schéma Zod.
- Schéma d'une fiche projet :
  ```
  titre: string
  resume: string                    // une ligne
  type: "academique" | "personnel"
  date: date
  duree?: string
  equipe?: number                   // 1 = seul
  role?: string
  technos: string[]
  competences: ("C1"|"C2"|"C3"|"C4"|"C5"|"C6")[]
  image?: string
  github?: string
  demo?: string
  featured?: boolean                // affiché sur l'accueil
  brouillon?: boolean               // exclu du site si true
  ```
- Le corps Markdown de chaque fiche suit cette structure : Contexte, Mon rôle, Fonctionnalités, Difficultés et solutions, Ce que j'ai appris.
- Crée **un seul fichier exemple**, `_exemple.md`, avec `brouillon: true`. Il sert de modèle et ne doit **pas** apparaître sur le site.
- Le dossier `src/content/projets/` ne contient donc aucun projet publié. **Le build doit réussir quand même.**
- Quand il n'y a aucun projet, affiche un état vide soigné, par exemple « Projets à venir ».

---

## Pages et structure

```
/                       Accueil : Hero, À propos, Compétences, Projets mis en avant, Contact
/projets                Filtres (Tous / Académiques / Personnels + par compétence C1–C6)
                        puis la section « Projets académiques », puis « Projets personnels »
/projets/[slug]         Page de détail d'un projet (modèle commun)
/404                    Page d'erreur personnalisée
```

Composants attendus : `Header` (navigation + bouton thème clair/sombre), `Footer`, `Hero`, `About`, `CompetenceCard`, `ProjectCard`, `ProjectFilter`, `EmptyState`, `Contact`.
Layouts : `BaseLayout` (balises meta, SEO, Open Graph) et `ProjectLayout`.

---

## Design
- Sobre, moderne et professionnel, mais avec du caractère : pas de template générique.
- Mobile en priorité, responsive.
- Thème clair et sombre (en suivant la préférence du système, avec un bouton pour basculer).
- Toutes les couleurs et polices sont définies dans des variables CSS, dans `src/styles/global.css`.
- Animations légères au défilement, désactivées si `prefers-reduced-motion` est actif.
- Pas de barres de pourcentage pour les compétences.

## Contraintes techniques
- Astro (dernière version stable) et CSS natif : pas de Tailwind, pas de framework UI.
- JavaScript minimal. Les filtres de la page Projets fonctionnent en JS côté client, sans dépendance.
- Accessibilité : HTML sémantique, `alt` sur les images, contrastes suffisants, navigation au clavier, lien « Aller au contenu ».
- Section Contact : un formulaire via **Formspree** (l'identifiant est un `TODO`) et les liens directs.
- Langue du site : `fr`.

## Déploiement sur GitHub Pages
- Dans `astro.config.mjs`, configure `site: "https://TODO-pseudo.github.io"` (le dépôt sera `TODO-pseudo.github.io`, donc pas de `base`).
- Ajoute `.github/workflows/deploy.yml` avec l'action officielle `withastro/action`. Le déploiement se lance à chaque push sur `main`.
- Ajoute un `.gitignore` adapté.

## README.md
Rédige un README en français qui explique :
1. comment lancer le site en local (`npm install`, `npm run dev`) ;
2. **comment ajouter un projet** (copier `_exemple.md`, le remplir, mettre `brouillon: false`) ;
3. comment modifier les compétences et le profil ;
4. comment déployer sur GitHub Pages (étape par étape, y compris le réglage Settings, puis Pages, puis Source : GitHub Actions) ;
5. la liste de tous les `TODO` qu'il me reste à compléter.

## Critères de fin
- `npm run build` réussit **sans erreur**, alors qu'aucun projet n'est publié.
- `npm run dev` affiche l'accueil avec le profil, les six compétences C1 à C6, un état vide pour les projets et la section contact.
- `/projets` affiche les filtres et un état vide pour les deux sections.
- Le fichier `_exemple.md` n'apparaît nulle part sur le site.
- Termine par un résumé de ce qui a été créé et la liste des `TODO`.

Ne fais pas de commit et ne pousse rien sur GitHub : je m'en occupe.
