/* Fonctionnement du site. Pour changer le contenu, allez plutôt dans le dossier "contenu". */
(function () {
  var S = window.SITE || {}, SV = window.SERVICES || [], P = window.PROJETS;
  var $ = function (q) { return document.querySelector(q); };
  var esc = function (t) {
    return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; });
  };
  var lien = function (p) { return "projet.html?id=" + encodeURIComponent(p.id); };
  var img = function (f, alt, cls) {
    return f ? '<img src="images/' + esc(encodeURIComponent(f)) + '" alt="' + esc(alt) + '"' + (cls ? ' class="' + cls + '"' : "") + ">" : "";
  };

  // Message d'aide si un fichier de contenu contient une faute de frappe
  if (!window.SITE || !P) {
    var a = document.createElement("p");
    a.className = "alerte";
    a.textContent = "Le fichier contenu/" + (P ? "site.js" : "projets.js") + " contient une erreur. Vérifiez la dernière modification : il manque souvent une virgule ou un guillemet. (Touche F12, onglet Console, pour voir la ligne.)";
    $("main").prepend(a);
  }
  P = (P || []).filter(Boolean);

  // Nom, année, menu du téléphone
  if (S.nom) {
    document.querySelectorAll("[data-nom]").forEach(function (e) { e.textContent = S.nom; });
    document.title = document.title.replace("TRWS", S.nom);
  }
  document.querySelectorAll("[data-annee]").forEach(function (e) { e.textContent = new Date().getFullYear(); });
  var menu = $(".menu"), nav = $(".tete nav");
  var ouvrir = function (o) { nav.classList.toggle("ouvert", o); menu.setAttribute("aria-expanded", o); };
  menu.onclick = function () { ouvrir(!nav.classList.contains("ouvert")); };
  nav.onclick = function () { ouvrir(false); };

  // Accueil : services
  if ($("#liste-services")) {
    $("#liste-services").innerHTML = SV.map(function (s) {
      var pr = P.filter(function (p) { return (p.domaines || []).includes(s.domaine); }).slice(0, 3);
      return '<li class="service"><h3>' + esc(s.titre) + "</h3><p>" + esc(s.texte) + '</p><ul class="preuves">' +
        pr.map(function (p) { return '<li><a href="' + lien(p) + '">' + esc(p.titre) + "</a></li>"; }).join("") + "</ul></li>";
    }).join("");
    $("#sujet").innerHTML = SV.map(function (s) { return "<option>" + esc(s.titre) + "</option>"; }).join("") + "<option>Autre demande</option>";
  }

  // Accueil : projets et filtres
  if ($("#grille")) {
    var domaines = ["Tous"];
    P.forEach(function (p) { (p.domaines || []).forEach(function (d) { if (!domaines.includes(d)) domaines.push(d); }); });
    var afficher = function (choix) {
      $("#filtres").querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.d === choix); });
      $("#grille").innerHTML = P.filter(function (p) { return choix === "Tous" || (p.domaines || []).includes(choix); }).map(function (p) {
        return '<li><a class="projet" href="' + lien(p) + '"><div class="vue">' + img(p.image, "") + "</div><h3>" + esc(p.titre) + "</h3><p>" +
          esc(p.resume) + '</p><p class="cadre">' + esc([p.cadre, p.annee].filter(Boolean).join(", ")) + "</p></a></li>";
      }).join("");
    };
    $("#filtres").innerHTML = domaines.map(function (d) { return '<button type="button" data-d="' + esc(d) + '">' + esc(d) + "</button>"; }).join("");
    $("#filtres").onclick = function (e) { if (e.target.dataset.d) afficher(e.target.dataset.d); };
    afficher("Tous");
  }

  // Accueil : contact
  if ($("#contact form")) {
    var co = [];
    if (S.email) co.push('<a href="mailto:' + esc(S.email) + '">' + esc(S.email) + "</a>");
    if (S.telephone) co.push('<a href="tel:' + esc(S.telephone.replace(/[^\d+]/g, "")) + '">' + esc(S.telephone) + "</a>");
    if (S.ville) co.push(esc(S.ville));
    if (/^https:\/\//.test(S.linkedin || "")) co.push('<a href="' + esc(S.linkedin) + '">LinkedIn</a>');
    $(".coord").innerHTML = co.map(function (c) { return "<li>" + c + "</li>"; }).join("");

    var f = $("#contact form"), etat = $(".etat"), bouton = f.querySelector("button");
    var champ = function (n) { return f.elements[n].value.trim(); };
    f.onsubmit = function (e) {
      e.preventDefault();
      if (champ("_gotcha")) return; // champ invisible : seul un robot le remplit
      if (S.formulaire) {
        bouton.disabled = true;
        etat.textContent = "Envoi en cours…";
        fetch(S.formulaire, { method: "POST", body: new FormData(f), headers: { Accept: "application/json" } })
          .then(function (r) { if (!r.ok) throw new Error(r.status); f.reset(); etat.textContent = "Message envoyé. Merci, nous vous répondrons par e-mail."; })
          .catch(function () { etat.textContent = "L'envoi a échoué. Réessayez" + (S.email ? " ou écrivez à " + S.email : "") + "."; })
          .then(function () { bouton.disabled = false; });
      } else if (S.email) {
        etat.textContent = "Votre messagerie s'ouvre avec le message prêt à envoyer. Sinon, écrivez à " + S.email + ".";
        location.href = "mailto:" + S.email + "?subject=" + encodeURIComponent(champ("sujet") + " - " + champ("nom")) +
          "&body=" + encodeURIComponent(champ("message") + "\r\n\r\n" + champ("nom") + "\r\n" + champ("email"));
      } else {
        etat.textContent = "Le formulaire n'est pas encore actif : ajoutez une adresse e-mail dans contenu/site.js.";
      }
    };
  }

  // Page d'un projet
  if ($("#fiche")) {
    var id = new URLSearchParams(location.search).get("id");
    var i = P.findIndex(function (p) { return p.id === id; }), p = P[i];
    if (!p) {
      $("#fiche").innerHTML = '<div class="bande simple"><div class="dedans"><h1>Projet introuvable</h1><p class="intro"><a href="index.html#realisations">Voir tous les projets</a></p></div></div>';
    } else {
      document.title = p.titre + " | " + (S.nom || "TRWS");
      $('meta[name="description"]').content = p.resume || "";
      var n = P[(i + 1) % P.length];
      var info = function (t, v) { return v && v.length ? "<dt>" + t + "</dt><dd>" + esc(Array.isArray(v) ? v.join(", ") : v) + "</dd>" : ""; };
      var bloc = function (t, v) { return v ? "<h2>" + t + "</h2><p>" + esc(v) + "</p>" : ""; };
      var liste = function (l, rendu) { return (l || []).map(rendu).join(""); };
      var travail = liste(p.travail, function (t) { return "<li>" + esc(t) + "</li>"; });
      var chiffres = liste(p.chiffres, function (c) { return "<div><b>" + esc(c[0]) + "</b>" + esc(c[1]) + "</div>"; });
      var galerie = liste(p.galerie, function (g) { return "<figure>" + img(g[0], g[1]) + "<figcaption>" + esc(g[1]) + "</figcaption></figure>"; });
      $("#fiche").innerHTML =
        '<div class="fiche-tete"><div class="dedans"><a href="index.html#realisations">Tous les projets</a><h1>' + esc(p.titre) + "</h1><p>" + esc(p.resume) + "</p></div></div>" +
        '<div class="bande"><div class="dedans"><div class="fiche"><div class="texte">' + img(p.image, p.titre, "principale") +
        bloc("Le besoin", p.besoin) +
        (travail && "<h2>Le travail réalisé</h2><ul>" + travail + "</ul>") +
        bloc("Le résultat", p.resultat) + "</div><aside>" +
        (chiffres && '<div class="chiffres">' + chiffres + "</div>") +
        '<dl class="infos">' + info("Cadre", p.cadre) + info("Année", String(p.annee || "")) + info("Équipe", p.equipe) + info("Domaines", p.domaines) + info("Technologies", p.outils) + "</dl></aside></div>" +
        (galerie && '<div class="galerie">' + galerie + "</div>") +
        '<div class="suite"><a class="bouton" href="index.html#contact">Parler de votre projet</a>' +
        (n !== p ? '<a href="' + lien(n) + '">Projet suivant : ' + esc(n.titre) + "</a>" : "") + "</div></div></div>";
    }
  }

  // Mentions légales
  if ($("#editeur")) {
    var lignes = [S.nom, S.statut, S.adresse, S.siret && "SIRET : " + S.siret, S.responsable && "Responsable de la publication : " + S.responsable, S.email, S.telephone];
    $("#editeur").innerHTML = lignes.filter(Boolean).map(esc).join("<br>");
    $("#hebergeur").textContent = S.hebergeur || "À compléter dans contenu/site.js avant la mise en ligne.";
  }

  // Le contenu est créé après le chargement : on rejoint la section demandée (#contact, etc.)
  if (location.hash.length > 1) {
    window.addEventListener("load", function () {
      var cible = document.getElementById(location.hash.slice(1));
      if (cible) cible.scrollIntoView({ behavior: "instant" });
    });
  }
})();
