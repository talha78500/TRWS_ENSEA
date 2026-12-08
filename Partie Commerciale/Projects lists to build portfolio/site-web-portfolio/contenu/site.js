/* ============================================================
   INFOS GÉNÉRALES DU SITE : à modifier ici.
   Laissez "" si vous n'avez pas encore l'information :
   la ligne ne s'affichera pas sur le site.
   ============================================================ */
window.SITE = {
  nom: "TRWS",
  email: "",            // ex. "contact@mon-domaine.fr"  (NÉCESSAIRE pour le formulaire)
  telephone: "",        // ex. "06 12 34 56 78"
  ville: "",            // ex. "Cergy"
  linkedin: "",         // ex. "https://www.linkedin.com/company/..."

  // Optionnel : recevoir les messages sans ouvrir la messagerie du visiteur.
  // Créez un formulaire sur https://formspree.io et collez son adresse ici.
  formulaire: "",       // ex. "https://formspree.io/f/abcdwxyz"

  // Pour la page "Mentions légales" (obligatoire pour un site professionnel)
  responsable: "",      // nom du responsable de la publication
  statut: "",           // ex. "Association loi 1901", "SAS au capital de ..."
  adresse: "",
  siret: "",
  hebergeur: ""         // nom, adresse et téléphone de l'hébergeur
};

/* LES SERVICES
   "domaine" doit être écrit exactement comme dans les "domaines" de projets.js :
   c'est ce qui relie un service à ses projets. */
window.SERVICES = [
  {
    domaine: "Électronique",
    titre: "Électronique et cartes",
    texte: "Choix des composants, schéma, routage du circuit imprimé, soudure et mesures sur banc."
  },
  {
    domaine: "Embarqué",
    titre: "Systèmes embarqués",
    texte: "Programmation de microcontrôleurs STM32, ESP32 et Arduino : capteurs, moteurs, liaisons radio."
  },
  {
    domaine: "Informatique",
    titre: "Informatique",
    texte: "Scripts Python, acquisition et affichage de données, outils qui relient un montage à un ordinateur."
  },
  {
    domaine: "Mécanique 3D",
    titre: "Conception mécanique 3D",
    texte: "Modélisation des supports, boîtiers et pièces de transmission autour de l'électronique."
  }
];
