const menuBouton = document.querySelector(".menu-bouton");
const navigation = document.querySelector(".navigation");
const modeNuitBouton = document.querySelector(".mode-nuit-bouton");

if (modeNuitBouton) {
  const actualiserModeNuitBouton = () => {
    const actif = document.documentElement.classList.contains("mode-nuit");
    const action = actif ? "Désactiver" : "Activer";
    modeNuitBouton.setAttribute("aria-label", `${action} le mode nuit`);
    modeNuitBouton.setAttribute("title", `${action} le mode nuit`);
    modeNuitBouton.setAttribute("aria-pressed", String(actif));
  };

  actualiserModeNuitBouton();
  modeNuitBouton.addEventListener("click", () => {
    const actif = document.documentElement.classList.toggle("mode-nuit");
    localStorage.setItem("camilla-mode-nuit", String(actif));
    actualiserModeNuitBouton();
  });
}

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

const nomsModeles = [
  null,
  "L'Alliance",
  "Élégance Graphique",
  "Éclat d'Été",
  "Épure Rayée",
  "Jardin d'Émeraude",
  "Prisme Coloré",
  "Noir Sauvage",
  "Émeraude Bohème",
  "Chic Intemporel",
  "Élégance Nocturne",
  "Aura Pourpre",
  "Fuchsia Élégant",
  "Éclat Précieux",
  "Soleil d'Abidjan",
  "Ambre Envoûtant",
  "Harmonie Minérale",
  "Majesté Turquoise",
  "Rose d'Empire",
  "Jardin Tropical"
];
const referenceModele = (numero) => `Modèle ${String(numero).padStart(2, "0")}`;

const formulaireCommande = document.querySelector("#formulaire-commande");
if (formulaireCommande) {
  const numeroWhatsApp = "2250142077279";
  const numeroModele = Number(new URLSearchParams(window.location.search).get("modele"));
  const nomModele = Number.isInteger(numeroModele) && numeroModele >= 1 && numeroModele < nomsModeles.length
    ? nomsModeles[numeroModele]
    : "";
  const modele = nomModele ? `${referenceModele(numeroModele)} — ${nomModele}` : "";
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
      nom: nomsModeles[1],
      couverture: "COLLECTION CB/wetransfer_tenue-1_2026-05-28_0509/1.png",
      photos: ["M1.jpg", "M2.jpg", "M3.jpg", "M4.jpg", "M5.jpg"],
      dossier: "COLLECTION CB/wetransfer_tenue-1_2026-05-28_0509"
    },
    {
      numero: 2,
      nom: nomsModeles[2],
      couverture: "COLLECTION CB/wetransfer_tenue-2_2026-05-28_0510/1.png",
      photos: ["A1.jpg", "A2.jpg", "A3.jpg", "A4.jpg", "A5.jpg"],
      dossier: "COLLECTION CB/wetransfer_tenue-2_2026-05-28_0510"
    },
    {
      numero: 3,
      nom: nomsModeles[3],
      couverture: "COLLECTION CB/wetransfer_tenue-4_2026-05-28_0512/1.png",
      photos: ["Y1.jpg", "Y2.jpg", "Y3.jpg", "Y4.jpg", "Y5.jpg"],
      dossier: "COLLECTION CB/wetransfer_tenue-4_2026-05-28_0512"
    },
    {
      numero: 4,
      nom: nomsModeles[4],
      couverture: "COLLECTION CB/wetransfer_tenue-6_2026-05-28_0514/1.gif",
      photos: ["G1.jpg", "G2.jpg", "G3.jpg", "G4.jpg", "G5.jpg"],
      dossier: "COLLECTION CB/wetransfer_tenue-6_2026-05-28_0514"
    },
    {
      numero: 5,
      nom: nomsModeles[5],
      couverture: "COLLECTION CB/wetransfer_tenue-7_2026-05-28_0515/NOUVELLE-COLLECTION-CAMILLA.png",
      photos: ["R1.jpg", "R2.jpg", "R3.jpg", "R4.jpg", "R5.jpg"],
      dossier: "COLLECTION CB/wetransfer_tenue-7_2026-05-28_0515"
    },
    {
      numero: 6,
      nom: nomsModeles[6],
      couverture: "COLLECTION CB/wetransfer_tenue-8_2026-05-28_0515/1.gif",
      photos: ["K1.jpg", "K2.jpg", "K3.jpg", "K4.jpg", "K5.jpg"],
      dossier: "COLLECTION CB/wetransfer_tenue-8_2026-05-28_0515"
    },
    {
      numero: 7,
      nom: nomsModeles[7],
      couverture: "COLLECTION CB/COVER CB/O3.gif",
      photos: ["O1.jpg", "O2.jpg", "O3.jpg", "O4.jpg", "O5.jpg"],
      dossier: "COLLECTION CB/wetransfer_tenue-9_2026-05-28_0516"
    },
    {
      numero: 8,
      nom: nomsModeles[8],
      couverture: "COLLECTION CB/COVER CB/P3.gif",
      photos: ["P1.jpg", "P2.jpg", "P3.jpg", "P4.jpg", "P5.jpg"],
      dossier: "COLLECTION CB/wetransfer_mannequin-1_2026-05-28_1757/wetransfer_tenue-10_2026-05-28_0517"
    },
    {
      numero: 9,
      nom: nomsModeles[9],
      couverture: "COLLECTION CB/COVER CB/T1.gif",
      photos: ["T1.jpg", "T2.jpg", "T3.jpg", "T4.jpg", "T5.jpg"],
      dossier: "COLLECTION CB/wetransfer_tenue-11_2026-05-28_0518"
    },
    {
      numero: 10,
      nom: nomsModeles[10],
      couverture: "COLLECTION CB/COVER CB/F3.png",
      photos: ["F1.jpg", "F2.jpg", "F3.jpg", "F4.jpg", "F5.jpg"],
      dossier: "COLLECTION CB/wetransfer_tenue-12_2026-05-28_0537"
    },
    {
      numero: 11,
      nom: nomsModeles[11],
      couverture: "COLLECTION CB/COVER CB/R3.png",
      photos: ["R1.jpg", "R2.jpg", "R3.jpg", "R4.jpg"],
      dossier: "COLLECTION CB/wetransfer_tenue-13_2026-05-28_0746"
    },
    {
      numero: 12,
      nom: nomsModeles[12],
      couverture: "COLLECTION CB/COVER CB/U4.png",
      photos: ["U1.jpg", "U2.jpg", "U3.jpg", "U4.jpg", "U5.jpg", "U6.jpg", "U7.jpg"],
      dossier: "COLLECTION CB/wetransfer_tenue-14_2026-05-28_0838"
    },
    {
      numero: 13,
      nom: nomsModeles[13],
      couverture: "COLLECTION CB/COVER CB/V2.png",
      photos: ["V1.jpg", "V2.jpg", "V3.jpg", "V4.jpg"],
      dossier: "COLLECTION CB/wetransfer_tenue-15_2026-05-28_0850"
    },
    {
      numero: 14,
      nom: nomsModeles[14],
      couverture: "COLLECTION CB/COVER CB/M3.png",
      photos: ["M1.jpg", "M2.jpg", "M3.jpg", "M4.jpg", "M5.jpg"],
      dossier: "COLLECTION CB/wetransfer_tenue-16_2026-05-28_0908"
    },
    {
      numero: 15,
      nom: nomsModeles[15],
      couverture: "COLLECTION CB/COVER CB/Q2.png",
      photos: ["Q1.jpg", "Q2.jpg", "Q3.jpg", "Q4.jpg", "Q5.jpg"],
      dossier: "COLLECTION CB/wetransfer_tenue-17_2026-05-28_0928"
    },
    {
      numero: 16,
      nom: nomsModeles[16],
      couverture: "COLLECTION CB/COVER CB/R1.png",
      photos: ["R1.jpg", "R2.jpg", "R3.jpg", "R4.jpg", "R5.jpg"],
      dossier: "COLLECTION CB/wetransfer_tenue-18_2026-05-28_1012"
    },
    {
      numero: 17,
      nom: nomsModeles[17],
      couverture: "COLLECTION CB/COVER CB/S4.png",
      photos: ["S1.jpg", "S2.jpg", "S3.jpg", "S4.jpg", "S5.jpg"],
      dossier: "COLLECTION CB/wetransfer_tenue-19_2026-05-28_1031"
    },
    {
      numero: 18,
      nom: nomsModeles[18],
      couverture: "COLLECTION CB/COVER CB/D4.png",
      photos: ["D1.jpg", "D2.jpg", "D3.jpg", "D4.jpg"],
      dossier: "COLLECTION CB/wetransfer_mannequin-6_2026-05-28_1801"
    },
    {
      numero: 19,
      nom: nomsModeles[19],
      couverture: "COLLECTION CB/COVER CB/W1.png",
      photos: [],
      dossier: ""
    }
  ];

  const selectionModeles = document.querySelector(".catalogue-entete--page");
  const titreCatalogue = document.querySelector("#titre-catalogue");
  const descriptionCatalogue = document.querySelector("#description-catalogue");
  let imagePage = document.querySelector("#image-page");
  let imagePageSuivante = document.querySelector("#image-page-suivante");
  const visuelsFlipbook = document.querySelector(".flipbook-visuels");
  const legendePage = document.querySelector("#legende-page");
  const boutonCommander = document.querySelector("#commander-modele");
  const boutonPrecedent = document.querySelector("#page-precedente");
  const boutonSuivant = document.querySelector("#page-suivante");
  const pages = (catalogue) => [
    `catalogue-covers/modele-${String(catalogue.numero).padStart(2, "0")}.jpg`,
    ...catalogue.photos.map((photo) => `images-optimisees/${catalogue.dossier}/${photo}`)
  ];

  listeModeles.innerHTML = catalogues.map((catalogue) => `
    <article class="catalogue-carte-conteneur">
      <a class="catalogue-carte" href="catalogue.html?modele=${catalogue.numero}">
        <img src="catalogue-covers/modele-${String(catalogue.numero).padStart(2, "0")}.jpg" loading="lazy" decoding="async" alt="Couverture de ${catalogue.nom}, ${referenceModele(catalogue.numero)}">
        <span><b>${catalogue.nom}</b><small>${referenceModele(catalogue.numero)} · Feuilleter</small></span>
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
      imagePage.alt = `${catalogueActif.nom}, ${referenceModele(catalogueActif.numero)}, ${pageActuelle === 0 ? "couverture" : `photo ${pageActuelle}`}`;
      legendePage.textContent = legende(pageActuelle);
      actualiserCommandes();
    };
    const changerPage = async (direction) => {
      const prochainePage = pageActuelle + direction;
      if (transitionEnCours || prochainePage < 0 || prochainePage >= images.length) return;

      transitionEnCours = true;
      actualiserCommandes();
      imagePageSuivante.alt = `${catalogueActif.nom}, ${referenceModele(catalogueActif.numero)}, ${prochainePage === 0 ? "couverture" : `photo ${prochainePage}`}`;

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
    titreCatalogue.textContent = `${catalogueActif.nom} — ${referenceModele(catalogueActif.numero)}`;
    descriptionCatalogue.textContent = "Feuilletez les photos de cette tenue.";
    boutonCommander.href = `commande.html?modele=${catalogueActif.numero}`;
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