const menuBouton = document.querySelector(".menu-bouton");
const navigation = document.querySelector(".navigation");

if (menuBouton && navigation) {
  menuBouton.addEventListener("click", () => {
    const ouvert = menuBouton.getAttribute("aria-expanded") === "true";
    menuBouton.setAttribute("aria-expanded", String(!ouvert));
    navigation.classList.toggle("navigation--ouverte", !ouvert);
  });

  navigation.querySelectorAll("a").forEach((lien) => {
    lien.addEventListener("click", () => {
      menuBouton.setAttribute("aria-expanded", "false");
      navigation.classList.remove("navigation--ouverte");
    });
  });
}

document.querySelectorAll(".piste").forEach((piste) => {
  const images = [...piste.children];
  images.forEach((image) => {
    const copie = image.cloneNode(true);
    copie.alt = "";
    copie.setAttribute("aria-hidden", "true");
    piste.append(copie);
  });
});

// Fait apparaître les éléments l'un après l'autre quand ils entrent à l'écran.
if ("IntersectionObserver" in window) {
  const observateur = new IntersectionObserver((entrees) => {
    entrees.filter((e) => e.isIntersecting).forEach((entree, rang) => {
      entree.target.style.transitionDelay = `${rang * 150}ms`;
      entree.target.classList.remove("cache");
      observateur.unobserve(entree.target);
    });
  }, { threshold: 0.2 });

  document.querySelectorAll(".apparait").forEach((element) => {
    element.classList.add("cache");
    observateur.observe(element);
  });
}

const annee = document.querySelector("#annee");
if (annee) annee.textContent = new Date().getFullYear();

const formulaireCommande = document.querySelector("#formulaire-commande");
if (formulaireCommande) {
  const numeroWhatsApp = "2250142077279";
  const numeroModele = Number(new URLSearchParams(window.location.search).get("modele"));
  const modele = Number.isInteger(numeroModele) && numeroModele >= 1 && numeroModele <= 6
    ? `Modèle ${String(numeroModele).padStart(2, "0")}`
    : "";
  const modeleSelectionne = document.querySelector("#modele-selectionne");

  if (modele && modeleSelectionne) {
    modeleSelectionne.textContent = `Votre commande concerne le ${modele}.`;
    modeleSelectionne.hidden = false;
  }

  formulaireCommande.addEventListener("submit", (event) => {
    event.preventDefault();
    const donnees = new FormData(formulaireCommande);
    const message = [
      "Bonjour Camilla Boutique, je souhaite passer une commande.",
      modele ? `Modèle : ${modele}` : "",
      `Nom complet : ${donnees.get("nom-complet")}`,
      `Numéro : ${donnees.get("numero")}`,
      `Ville : ${donnees.get("ville")}`,
      `Lieu de livraison : ${donnees.get("lieu-livraison")}`
    ].filter(Boolean).join("\n");
    const lienWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(message)}`;
    window.location.href = lienWhatsApp;
  });
}

const listeModeles = document.querySelector("#liste-modeles");
const lecteurCatalogue = document.querySelector("#lecteur-catalogue");

if (listeModeles && lecteurCatalogue) {
  const catalogues = [
    {
      numero: 1,
      nom: "Modèle 01",
      couverture: "COLLECTION CB/wetransfer_tenue-1_2026-05-28_0509/1.png",
      photos: ["M1.jpg", "M2.jpg", "M3.jpg", "M4.jpg", "M5.jpg"],
      dossier: "COLLECTION CB/wetransfer_tenue-1_2026-05-28_0509"
    },
    {
      numero: 2,
      nom: "Modèle 02",
      couverture: "COLLECTION CB/wetransfer_tenue-2_2026-05-28_0510/1.png",
      photos: ["A1.jpg", "A2.jpg", "A3.jpg", "A4.jpg", "A5.jpg"],
      dossier: "COLLECTION CB/wetransfer_tenue-2_2026-05-28_0510"
    },
    {
      numero: 3,
      nom: "Modèle 03",
      couverture: "COLLECTION CB/wetransfer_tenue-4_2026-05-28_0512/1.png",
      photos: ["Y1.jpg", "Y2.jpg", "Y3.jpg", "Y4.jpg", "Y5.jpg"],
      dossier: "COLLECTION CB/wetransfer_tenue-4_2026-05-28_0512"
    },
    {
      numero: 4,
      nom: "Modèle 04",
      couverture: "COLLECTION CB/wetransfer_tenue-6_2026-05-28_0514/1.gif",
      photos: ["G1.jpg", "G2.jpg", "G3.jpg", "G4.jpg", "G5.jpg"],
      dossier: "COLLECTION CB/wetransfer_tenue-6_2026-05-28_0514"
    },
    {
      numero: 5,
      nom: "Modèle 05",
      couverture: "COLLECTION CB/wetransfer_tenue-7_2026-05-28_0515/NOUVELLE-COLLECTION-CAMILLA.png",
      photos: ["R1.jpg", "R2.jpg", "R3.jpg", "R4.jpg", "R5.jpg"],
      dossier: "COLLECTION CB/wetransfer_tenue-7_2026-05-28_0515"
    },
    {
      numero: 6,
      nom: "Modèle 06",
      couverture: "COLLECTION CB/wetransfer_tenue-8_2026-05-28_0515/1.gif",
      photos: ["K1.jpg", "K2.jpg", "K3.jpg", "K4.jpg", "K5.jpg"],
      dossier: "COLLECTION CB/wetransfer_tenue-8_2026-05-28_0515"
    }
  ];

  const selectionModeles = document.querySelector(".catalogue-entete--page");
  const titreCatalogue = document.querySelector("#titre-catalogue");
  const descriptionCatalogue = document.querySelector("#description-catalogue");
  let imagePage = document.querySelector("#image-page");
  let imagePageSuivante = document.querySelector("#image-page-suivante");
  const visuelsFlipbook = document.querySelector(".flipbook-visuels");
  const legendePage = document.querySelector("#legende-page");
  const boutonPrecedent = document.querySelector("#page-precedente");
  const boutonSuivant = document.querySelector("#page-suivante");
  const pages = (catalogue) => [
    catalogue.couverture,
    ...catalogue.photos.map((photo) => `${catalogue.dossier}/${photo}`)
  ];

  listeModeles.innerHTML = catalogues.map((catalogue) => `
    <article class="catalogue-carte-conteneur">
      <a class="catalogue-carte" href="catalogue.html?modele=${catalogue.numero}">
        <img src="${catalogue.couverture}" alt="Couverture du ${catalogue.nom}">
        <span><b>${catalogue.nom}</b><small>Feuilleter le catalogue</small></span>
      </a>
      <a class="bouton bouton--clair catalogue-commander" href="commande.html?modele=${catalogue.numero}">Commander</a>
    </article>
  `).join("");

  const numeroDemande = Number(new URLSearchParams(window.location.search).get("modele"));
  const catalogueActif = catalogues.find((catalogue) => catalogue.numero === numeroDemande);

  if (catalogueActif) {
    let pageActuelle = 0;
    let transitionEnCours = false;
    const images = pages(catalogueActif);
    const legende = (index) => index === 0
      ? `Couverture · page 1 sur ${images.length}`
      : `Photo ${index} · page ${index + 1} sur ${images.length}`;
    const actualiserCommandes = () => {
      boutonPrecedent.disabled = transitionEnCours || pageActuelle === 0;
      boutonSuivant.disabled = transitionEnCours || pageActuelle === images.length - 1;
    };
    const afficherPage = () => {
      imagePage.src = images[pageActuelle];
      imagePage.alt = `${catalogueActif.nom}, ${pageActuelle === 0 ? "couverture" : `photo ${pageActuelle}`}`;
      legendePage.textContent = legende(pageActuelle);
      actualiserCommandes();
    };
    const changerPage = async (direction) => {
      const prochainePage = pageActuelle + direction;
      if (transitionEnCours || prochainePage < 0 || prochainePage >= images.length) return;

      transitionEnCours = true;
      actualiserCommandes();
      imagePageSuivante.alt = `${catalogueActif.nom}, ${prochainePage === 0 ? "couverture" : `photo ${prochainePage}`}`;

      try {
        await new Promise((resolve, reject) => {
          const prechargement = new Image();
          prechargement.onload = resolve;
          prechargement.onerror = () => reject(new Error(`Impossible de charger l’image ${images[prochainePage]}`));
          prechargement.src = images[prochainePage];

          if (prechargement.complete) {
            if (prechargement.naturalWidth > 0) resolve();
            else reject(new Error(`Impossible de charger l’image ${images[prochainePage]}`));
          }
        });

        imagePageSuivante.src = images[prochainePage];
        visuelsFlipbook.classList.add(direction > 0 ? "flipbook-visuels--vers-avant" : "flipbook-visuels--vers-arriere");
        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          await new Promise((resolve) => {
            imagePageSuivante.addEventListener("transitionend", resolve, { once: true });
            window.setTimeout(resolve, 260);
          });
        }

        pageActuelle = prochainePage;
        visuelsFlipbook.classList.add("flipbook-visuels--sans-transition");
        visuelsFlipbook.classList.remove("flipbook-visuels--vers-avant", "flipbook-visuels--vers-arriere");
        visuelsFlipbook.insertBefore(imagePageSuivante, imagePage);
        imagePage.setAttribute("aria-hidden", "true");
        imagePageSuivante.removeAttribute("aria-hidden");
        const imagePrecedente = imagePage;
        imagePage = imagePageSuivante;
        imagePageSuivante = imagePrecedente;
        imagePageSuivante.alt = "";
        legendePage.textContent = legende(pageActuelle);
        await new Promise((resolve) => window.requestAnimationFrame(resolve));
        visuelsFlipbook.classList.remove("flipbook-visuels--sans-transition");
      } catch (erreur) {
        console.error(erreur);
        legendePage.textContent = "Cette image n’a pas pu être chargée.";
      } finally {
        transitionEnCours = false;
        actualiserCommandes();
      }
    };

    selectionModeles.hidden = true;
    listeModeles.hidden = true;
    titreCatalogue.textContent = catalogueActif.nom;
    descriptionCatalogue.textContent = "Feuilletez les photos de ce modèle.";
    lecteurCatalogue.hidden = false;
    afficherPage();

    boutonPrecedent.addEventListener("click", () => {
      void changerPage(-1);
    });

    boutonSuivant.addEventListener("click", () => {
      void changerPage(1);
    });

    window.addEventListener("keydown", (event) => {
      if (event.key === "ArrowRight") void changerPage(1);
      else if (event.key === "ArrowLeft") void changerPage(-1);
    });
  }
}