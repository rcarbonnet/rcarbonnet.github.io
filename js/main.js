/* ==========================================================================
   Portfolio – scripts du site (sans dépendance)
   Chaque bloc ne s'exécute que si les éléments concernés sont dans la page.

     1. Thème clair / sombre
     2. Menu mobile
     3. Animations au défilement
     4. Filtres de la page Projets
     5. Formulaire de contact (Formspree)
     6. Page 404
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
    boutonTheme.setAttribute("aria-label", sombre ? "Passer au thème clair" : "Passer au thème sombre");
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
     2. Menu mobile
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
     3. Animations au défilement : les éléments [data-reveal] apparaissent
     en fondu quand ils entrent dans l'écran.
     ------------------------------------------------------------------------ */
  const aReveler = document.querySelectorAll("[data-reveal]");
  const mouvementReduit = matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (mouvementReduit || !("IntersectionObserver" in window)) {
    aReveler.forEach((el) => el.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    aReveler.forEach((el) => observer.observe(el));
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
     5. Formulaire de contact : envoi à Formspree sans quitter la page.
     Sans JavaScript, le formulaire est envoyé normalement.
     ------------------------------------------------------------------------ */
  const form = document.querySelector("[data-contact]");
  const statutForm = document.querySelector("[data-contact-statut]");

  form?.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!statutForm) return;
    statutForm.dataset.etat = "";

    // Tant que l'identifiant Formspree n'est pas renseigné, on n'envoie rien
    if (form.action.includes("TODO")) {
      statutForm.textContent = "Le formulaire n'est pas encore configuré : écris-moi directement par e-mail.";
      statutForm.dataset.etat = "erreur";
      return;
    }

    const bouton = form.querySelector("button[type=submit]");
    if (bouton) bouton.disabled = true;
    statutForm.textContent = "Envoi en cours…";

    try {
      const reponse = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!reponse.ok) throw new Error(String(reponse.status));
      form.reset();
      statutForm.textContent = "Merci ! Ton message a bien été envoyé.";
      statutForm.dataset.etat = "succes";
    } catch {
      statutForm.textContent = "L'envoi a échoué. Réessaie, ou écris-moi directement par e-mail.";
      statutForm.dataset.etat = "erreur";
    } finally {
      if (bouton) bouton.disabled = false;
    }
  });

  /* ------------------------------------------------------------------------
     6. Page 404 : affiche l'adresse demandée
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
