/* ==========================================================================
   Portfolio – scripts du site (sans dépendance)
   Chaque bloc ne s'exécute que si les éléments concernés sont dans la page.

     1. Mode jour / nuit
     2. Apparence : classique ou course à pied
     3. Menu mobile
     4. Filtres de la page Projets
     5. Page 404

   Choix mémorisés dans le navigateur (localStorage) :
     - "theme"     : "light" | "dark"     (absent : préférence du système)
     - "apparence" : "sobre" | "course"   (absent : apparence classique)
   ========================================================================== */

(() => {
  "use strict";

  const root = document.documentElement;

  /* ------------------------------------------------------------------------
     1. Thème clair / sombre
     Le thème initial est appliqué dans le <head> de chaque page (pour éviter
     un flash). Ici, on gère le bouton et le suivi de la préférence système.
     ------------------------------------------------------------------------ */
  const boutonTheme = document.querySelector(".theme-toggle");

  const lireChoix = () => {
    try {
      return localStorage.getItem("theme");
    } catch {
      return null;
    }
  };

  const majLibelleTheme = () => {
    if (!boutonTheme) return;
    const sombre = root.dataset.theme === "dark";
    boutonTheme.setAttribute("aria-label", sombre ? "Passer en mode jour" : "Passer en mode nuit");
  };
  majLibelleTheme();

  boutonTheme?.addEventListener("click", () => {
    const suivant = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = suivant;
    try {
      localStorage.setItem("theme", suivant);
    } catch {}
    majLibelleTheme();
  });

  // Suit le système tant que l'utilisateur n'a rien choisi
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
    if (!lireChoix()) {
      root.dataset.theme = e.matches ? "dark" : "light";
      majLibelleTheme();
    }
  });

  /* ------------------------------------------------------------------------
     2. Apparence : classique (data-style="sobre") ou course à pied
     (data-style="course"). L'apparence initiale est appliquée dans le
     <head> de chaque page ; ici, on gère le bouton chaussure de l'en-tête.
     Le changement est immédiat : seul l'attribut de <html> change, les
     styles de css/course.css s'appliquent ou disparaissent aussitôt.
     ------------------------------------------------------------------------ */
  const CLE_APPARENCE = "apparence";
  const boutonStyle = document.querySelector(".style-toggle");

  // L'ancienne version pixel (dossier _course/) enregistrait la clé « style »
  // ("pixel" ou "sobre") : on reprend le choix « pixel » puis on l'efface.
  try {
    const ancien = localStorage.getItem("style");
    if (ancien !== null) {
      if (ancien === "pixel" && localStorage.getItem(CLE_APPARENCE) === null) {
        localStorage.setItem(CLE_APPARENCE, "course");
      }
      localStorage.removeItem("style");
    }
  } catch {}

  const majBoutonStyle = () => {
    if (!boutonStyle) return;
    const course = root.dataset.style === "course";
    boutonStyle.setAttribute("aria-pressed", String(course));
    boutonStyle.title = course ? "Revenir à l'apparence classique" : "Passer à l'apparence course à pied";
  };
  majBoutonStyle();

  // Repère pour garder le même contenu en haut de l'écran : les deux
  // apparences n'ont pas les mêmes hauteurs, la position seule ne suffit pas.
  const prendreRepere = () => {
    if (window.scrollY < 1) return null;
    const haut = document.querySelector(".site-header")?.getBoundingClientRect().bottom ?? 0;
    const elements = document.querySelectorAll("main :is(h1, h2, h3, p, li, dt, dd, .panneau, .carte-projet)");
    for (const el of elements) {
      const r = el.getBoundingClientRect();
      if (r.height > 0 && r.top >= haut) return { el, top: r.top };
    }
    return null;
  };

  const recaler = (repere) => {
    if (!repere) return;
    const ecart = repere.el.getBoundingClientRect().top - repere.top;
    if (ecart) window.scrollBy({ top: ecart, behavior: "instant" });
  };

  boutonStyle?.addEventListener("click", () => {
    const repere = prendreRepere();
    const suivant = root.dataset.style === "course" ? "sobre" : "course";
    root.dataset.style = suivant;
    try {
      localStorage.setItem(CLE_APPARENCE, suivant);
    } catch {}
    majBoutonStyle();
    recaler(repere);
    // La police pixel arrive parfois un instant plus tard : on recale encore
    if (suivant === "course" && document.fonts) {
      document.fonts.load('1em "Tiny5"').then(() => recaler(repere), () => {});
    }
  });

  /* ------------------------------------------------------------------------
     3. Menu mobile
     ------------------------------------------------------------------------ */
  const boutonMenu = document.querySelector(".nav-toggle");
  const listeNav = document.getElementById("nav-liste");

  if (boutonMenu && listeNav) {
    const fermerMenu = () => boutonMenu.setAttribute("aria-expanded", "false");

    boutonMenu.addEventListener("click", () => {
      const ouvert = boutonMenu.getAttribute("aria-expanded") === "true";
      boutonMenu.setAttribute("aria-expanded", String(!ouvert));
    });

    listeNav.addEventListener("click", (e) => {
      if (e.target.closest("a")) fermerMenu();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && boutonMenu.getAttribute("aria-expanded") === "true") {
        fermerMenu();
        boutonMenu.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Filtres de la page Projets
     Balisage attendu :
       - sections : data-section-type="academique" | "personnel"
       - cartes   : data-projet data-type="…" data-competences="C1 C4"
       - boutons  : data-filtre="type|competence" data-valeur="…"
     L'état est reflété dans l'URL : projets.html?type=personnel&competence=C4
     ------------------------------------------------------------------------ */
  const filtres = document.querySelector("[data-filtres]");

  // Compteurs « 00 » à côté du titre de chaque section
  document.querySelectorAll("[data-section-type]").forEach((section) => {
    const compteur = section.querySelector("[data-compteur]");
    if (compteur) {
      const n = section.querySelectorAll("[data-projet]").length;
      compteur.textContent = String(n).padStart(2, "0");
    }
  });

  if (filtres) {
    const boutons = filtres.querySelectorAll("button[data-filtre]");
    const statut = filtres.querySelector("[data-filtres-statut]");
    const sections = document.querySelectorAll("[data-section-type]");
    const totalCartes = document.querySelectorAll("[data-projet]").length;

    const valeursValides = (filtre) =>
      Array.from(boutons)
        .filter((b) => b.dataset.filtre === filtre)
        .map((b) => b.dataset.valeur);

    // État initial lu dans l'URL
    const params = new URLSearchParams(location.search);
    const etat = { type: "tous", competence: "toutes" };
    const typeUrl = params.get("type");
    const compUrl = (params.get("competence") || "").toUpperCase();
    if (valeursValides("type").includes(typeUrl)) etat.type = typeUrl;
    if (valeursValides("competence").includes(compUrl)) etat.competence = compUrl;

    const appliquer = () => {
      boutons.forEach((b) => {
        b.setAttribute("aria-pressed", String(etat[b.dataset.filtre] === b.dataset.valeur));
      });

      let visibles = 0;
      sections.forEach((section) => {
        const sectionVisible = etat.type === "tous" || etat.type === section.dataset.sectionType;
        section.hidden = !sectionVisible;

        const cartes = section.querySelectorAll("[data-projet]");
        let visiblesSection = 0;
        cartes.forEach((carte) => {
          const comps = (carte.dataset.competences || "").split(/\s+/);
          const ok = etat.competence === "toutes" || comps.includes(etat.competence);
          carte.hidden = !ok;
          if (ok) visiblesSection++;
        });

        const aucun = section.querySelector("[data-aucun-resultat]");
        if (aucun) aucun.hidden = !(cartes.length > 0 && visiblesSection === 0);
        if (sectionVisible) visibles += visiblesSection;
      });

      if (statut) {
        statut.textContent =
          totalCartes === 0
            ? "Aucun projet publié pour le moment."
            : `${visibles} projet${visibles > 1 ? "s" : ""} affiché${visibles > 1 ? "s" : ""}.`;
      }

      // URL partageable (ignorée en local, où history peut être restreint)
      try {
        const url = new URL(location.href);
        url.searchParams.delete("type");
        url.searchParams.delete("competence");
        if (etat.type !== "tous") url.searchParams.set("type", etat.type);
        if (etat.competence !== "toutes") url.searchParams.set("competence", etat.competence);
        history.replaceState(null, "", url);
      } catch {}
    };

    boutons.forEach((b) =>
      b.addEventListener("click", () => {
        etat[b.dataset.filtre] = b.dataset.valeur;
        appliquer();
      }),
    );

    appliquer();
  }

  /* ------------------------------------------------------------------------
     5. Page 404 : affiche l'adresse demandée
     ------------------------------------------------------------------------ */
  const chemin = document.querySelector("[data-chemin]");
  if (chemin) {
    try {
      chemin.textContent = decodeURIComponent(location.pathname);
    } catch {
      chemin.textContent = location.pathname;
    }
  }
})();
