/* ============================================================
   LES PROJETS : pour en ajouter un
   1. Mettez vos photos dans le dossier "images".
   2. Copiez le MODÈLE ci-dessous, collez-le juste après
      "window.PROJETS = [" et remplissez-le.
   3. Enregistrez, puis rechargez la page dans le navigateur.

   Le premier projet de la liste s'affiche en premier.
   N'oubliez pas la virgule après chaque accolade  },
   Dans un texte, utilisez l'apostrophe ' mais pas le guillemet "

   ---------------- MODÈLE À COPIER ----------------
  {
    id: "mon-projet",                  // unique, sans espace ni accent
    titre: "Titre du projet",
    resume: "Une phrase qui explique le projet.",
    domaines: ["Électronique", "Informatique"],
    cadre: "Projet de 2e année, ENSEA",
    annee: "2026",
    equipe: ["Prénom Nom", "Prénom Nom"],
    image: "mon-projet.jpg",           // "" si pas de photo
    besoin: "Le problème de départ.",
    travail: ["Première chose réalisée.", "Deuxième chose réalisée."],
    resultat: "Ce qui marche à la fin, et ce qui reste à faire.",
    chiffres: [["24 V", "alimentation du moteur"]],
    outils: ["STM32", "KiCad"],
    galerie: [["photo2.jpg", "Légende de la photo"]]
  },
   -------------------------------------------------
   ============================================================ */
window.PROJETS = [
  {
    id: "intercom-bluetooth",
    titre: "Intercom Bluetooth pour casque de moto",
    resume: "Une carte compacte pour écouter de la musique et gérer ses appels depuis le casque.",
    domaines: ["Électronique", "Embarqué"],
    cadre: "Projet de semestre 6, ENSEA",
    annee: "2025",
    equipe: ["Julien Burger", "Nuvaragan Kulasingam", "Yacoub Abdoulkader", "Ryad Kacha", "Cyrille Velanganni", "avec l'aide de Bilal Yousfi"],
    image: "intercom-v1.jpg",
    besoin: "Tenir dans un casque, se recharger en USB-C, durer plus de 4 heures et se piloter avec quelques boutons : volume, titres, appels.",
    travail: [
      "Choix du module audio Bluetooth BM83, livré avec son firmware, pour limiter le développement logiciel.",
      "Première carte à 4 couches, avec sérigraphie. Elle n'a pas fonctionné : certains composants ne convenaient pas au regard de la documentation technique.",
      "Deuxième carte à 2 couches, partiellement fonctionnelle.",
      "Configuration et mise à jour du firmware du module."
    ],
    resultat: "La deuxième carte est partiellement fonctionnelle. En démonstration, un ordinateur détecte le module et s'y connecte en Bluetooth.",
    chiffres: [["2", "versions de carte fabriquées"], ["4 h", "d'autonomie minimum visée"], ["5.3", "version Bluetooth visée"]],
    outils: ["BM83", "UART", "USB-C", "Régulateur AZ1117C", "USBLC6-2"],
    galerie: [["intercom-v2.jpg", "Deuxième version, 2 couches, avec son haut-parleur"]]
  },
  {
    id: "drone-medical",
    titre: "Drone de livraison de kit médical",
    resume: "Un octocoptère pensé pour apporter un défibrillateur sur le lieu d'un accident.",
    domaines: ["Électronique", "Embarqué"],
    cadre: "Projet de BTS SNEC, Rennes",
    annee: "2023",
    equipe: ["Yacoub Abdoulkader"],
    image: "drone-cablage.jpg",
    besoin: "Acheminer du matériel de secours par les airs, sur un trajet défini par coordonnées GPS. Le projet était réparti entre trois étudiants ; cette page présente la partie pilotage et train d'atterrissage.",
    travail: [
      "Comparaison de trois contrôleurs de vol. Le Pixhawk Cube est retenu : il est open source et dispose du GPS et de la télémétrie.",
      "Câblage des contrôleurs de moteurs (ESC) et étalonnage des capteurs, de la radio et des ESC.",
      "Conception d'une carte qui ouvre et ferme le train d'atterrissage : capteur optique, filtre à 500 Hz, ATmega328P et pont en H.",
      "Mesures à l'oscilloscope de la détection, avec et sans obstacle, et routage de la carte."
    ],
    resultat: "À la revue de projet, la détection optique était mesurée sur prototype et la carte du train d'atterrissage était routée.",
    chiffres: [["500 Hz", "fréquence du capteur optique"], ["3", "contrôleurs de vol comparés"]],
    outils: ["Pixhawk Cube", "Mission Planner", "ATmega328P", "CNY70", "SysML"],
    galerie: [
      ["drone-structure.jpg", "Le drone à l'atelier"],
      ["drone-prototype.jpg", "Prototype sur plaque d'essai"],
      ["drone-filtre.jpg", "Schéma du filtre à 500 Hz"],
      ["drone-routage.jpg", "Routage de la carte du train d'atterrissage"]
    ]
  },
  {
    id: "cartographie-2d",
    titre: "Cartographie d'une pièce en 2D",
    resume: "Un capteur de distance qui balaie la pièce et envoie ses mesures à un ordinateur.",
    domaines: ["Embarqué", "Informatique", "Mécanique 3D"],
    cadre: "Projet de 1re année, ENSEA",
    annee: "2025",
    equipe: ["Loick Gomes Grancho", "Fayçal Bouiddouh"],
    image: "cartographie-montage.jpg",
    besoin: "Balayer une pièce avec un capteur de distance et en dessiner le plan sur un ordinateur.",
    travail: [
      "Mise en service du capteur de distance VL53L1X en I²C sur Arduino.",
      "Remplacement du servomoteur, limité à 180°, par un moteur pas à pas 12 V et son driver.",
      "Modélisation des pièces sous Onshape : une base fixée au moteur et une transmission par courroie.",
      "Script Python qui lit le port série, convertit les données en coordonnées et trace les points en direct."
    ],
    resultat: "Un prototype assemblé qui réunit le balayage motorisé, la liaison série et l'affichage en direct.",
    chiffres: [["3 200", "micropas par tour"], ["360°", "de balayage"], ["40 h", "de séances de projet"]],
    outils: ["Arduino", "VL53L1X", "Python", "Matplotlib", "Onshape"],
    galerie: [
      ["cartographie-support.jpg", "Support du capteur"],
      ["cartographie-poulie.jpg", "Poulie de transmission"]
    ]
  },
  {
    id: "voiture-camera",
    titre: "Voiture radiocommandée avec caméra",
    resume: "Un châssis en aluminium, un moteur 24 V et une caméra pour suivre la route en direct.",
    domaines: ["Électronique", "Embarqué", "Mécanique 3D"],
    cadre: "Projet de semestre 6, ENSEA",
    annee: "2025",
    equipe: ["Mathias Bideaux", "Salim Bouateli"],
    image: "voiture-carrosserie.jpg",
    besoin: "Piloter une voiture à distance, en marche avant comme en marche arrière, et suivre ses déplacements en temps réel.",
    travail: [
      "Lecture par une STM32 du signal de la radiocommande 2,4 GHz, prévu pour des servomoteurs et non pour un gros moteur.",
      "Adaptation de ce signal pour commander le moteur par un double pont en H.",
      "Module ESP32 avec caméra, consultable depuis un navigateur.",
      "Étude d'une recharge solaire : 22 V relevés au soleil sur le panneau."
    ],
    resultat: "Une voiture assemblée, avec sa commande moteur et sa caméra. La recharge solaire n'a pas été intégrée, faute de temps et de matériel.",
    chiffres: [["24 V", "pour le moteur"], ["3 000", "tours par minute"], ["2,4 GHz", "liaison radio"]],
    outils: ["STM32L476", "ESP32-CAM", "Double pont en H", "PWM", "Oscilloscope"],
    galerie: [
      ["voiture-chassis.jpg", "Châssis en aluminium"],
      ["voiture-oscilloscope.jpg", "Signaux de commande à l'oscilloscope"],
      ["voiture-camera.jpg", "Module ESP32 et sa caméra"],
      ["voiture-cao.jpg", "Modèle 3D de la carrosserie"]
    ]
  }
];
