/* Barre de navigation commune aux pages d'administration du Bossa Nova Café.
   Utilisation : <script src="nav-admin.js" data-page="stock"></script>, placé là où la barre doit apparaître
   (tout en haut du <body> d'une page d'administration). Dans le portail de réservations :
   <script src="../soirees/nav-admin.js" data-page="reservations"></script>.
   Pour ajouter une page à toutes les barres : l'ajouter dans PAGES ci-dessous, et dans admin.html. */
(function () {
  const script = document.currentScript;
  // Les visites de l'équipe ne sont pas comptées dans GoatCounter (tout le site bossa-nova-cafe.github.io)
  try { localStorage.setItem("skipgc", "t"); } catch (e) { /* navigation privée */ }
  if (!script) return;
  const ici = script.dataset.page || "";

  // iPad et iPhone : la mémoire hors ligne de Firestore (IndexedDB) peut se bloquer quand Safari ou
  // l'icône de l'écran d'accueil reprend après une pause, et la page reste blanche. On s'en passe.
  // ?sansmemoire dans l'adresse fait de même sur un autre appareil.
  const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  window.NAV_ADM_SANS_MEMOIRE = ios || /[?&]sansmemoire\b/.test(location.search);
  const autonome = navigator.standalone === true || (window.matchMedia && matchMedia("(display-mode: standalone)").matches);
  // Les deux sites sont voisins sur bossa-nova-cafe.github.io : /soirees/ et /bossa-nova-reservations/
  const depuisResa = /bossa-nova-reservations/.test(location.pathname);
  const S = depuisResa ? "../soirees/" : "";
  const R = depuisResa ? "" : "../bossa-nova-reservations/";

  const PAGES = [
    { id: "accueil", nom: "Accueil", href: S + "admin.html" },
    { id: "remplir", nom: "Soirées à remplir", href: S + "remplir.html" },
    { id: "stock", nom: "Stock", href: S + "stock.html" },
    { id: "temperatures", nom: "Températures", href: S + "temperatures.html" },
    { id: "nettoyage", nom: "Nettoyage", href: S + "nettoyage.html" },
    { id: "caisse", nom: "Caisse", href: S + "caisse.html" },
    { id: "reservations", nom: "Réservations", href: R + "index.html#gestion" },
    { id: "festa", nom: "Prix de la Festa", href: S + "festa-admin.html" },
    { id: "achats", nom: "Achats des soirées", href: S + "achats.html" },
    { id: "stats", nom: "Statistiques", href: S + "statistiques.html" }
  ];

  const css = `
  .nav-adm { background: #082a1f; color: #fbf6e9; font-family: "Poppins", system-ui, -apple-system, "Segoe UI", sans-serif; font-size: 13.5px; padding-top: env(safe-area-inset-top, 0px); position: relative; z-index: 30; }
  .nav-adm__in { max-width: 1100px; margin: 0 auto; display: flex; align-items: center; gap: 6px; overflow-x: auto; -webkit-overflow-scrolling: touch; scrollbar-width: none;
    padding: 7px max(12px, env(safe-area-inset-right, 0px)) 7px max(12px, env(safe-area-inset-left, 0px)); }
  .nav-adm__in::-webkit-scrollbar { display: none; }
  .nav-adm a { color: #d5e3da; text-decoration: none; white-space: nowrap; padding: 6px 12px; border-radius: 999px; font-weight: 500; line-height: 1.2; }
  .nav-adm a:hover { background: rgba(255,255,255,.08); color: #fff; }
  .nav-adm a:focus-visible { outline: 2px solid #f2c230; outline-offset: 1px; }
  .nav-adm a[aria-current="page"] { background: #f2c230; color: #0f3d2e; font-weight: 600; }
  .nav-adm__marque { font-weight: 600; letter-spacing: 1.5px; text-transform: uppercase; font-size: 11px; color: #f2c230; padding-right: 6px; white-space: nowrap; }
  .nav-adm__sep { width: 1px; align-self: stretch; background: rgba(255,255,255,.15); margin: 4px 2px; flex: none; }
  .nav-adm--encart { border-radius: 12px; margin: 0 0 14px; padding-top: 0; }
  .nav-adm--encart .nav-adm__in { padding-left: 10px; padding-right: 10px; }
  .nav-adm__recharger { margin-left: auto; flex: none; background: none; border: 1px solid rgba(255,255,255,.25); color: #fbf6e9; border-radius: 999px; padding: 5px 11px; font: inherit; font-weight: 600; cursor: pointer; }
  .nav-adm__panne { background: #fde6e3; color: #b3261e; font-family: "Poppins", system-ui, sans-serif; font-size: 14px; font-weight: 600; padding: 12px 16px; display: flex; gap: 12px; align-items: center; justify-content: center; flex-wrap: wrap; }
  .nav-adm__panne button { background: #b3261e; color: #fff; border: 0; border-radius: 999px; padding: 8px 16px; font: inherit; cursor: pointer; }
  @media print { .nav-adm, .nav-adm__panne { display: none; } }`;
  if (!document.getElementById("nav-adm-style")) {
    const st = document.createElement("style"); st.id = "nav-adm-style"; st.textContent = css; document.head.appendChild(st);
  }

  const nav = document.createElement("nav");
  nav.className = "nav-adm";
  if (script.parentNode !== document.body) nav.classList.add("nav-adm--encart");
  nav.setAttribute("aria-label", "Pages d’administration");
  const ins = document.createElement("div");
  ins.className = "nav-adm__in";
  const marque = document.createElement("span");
  marque.className = "nav-adm__marque"; marque.textContent = "Bossa Nova · Admin";
  ins.appendChild(marque);
  PAGES.forEach((p, i) => {
    if (i === 1) { const s = document.createElement("span"); s.className = "nav-adm__sep"; ins.appendChild(s); }
    const a = document.createElement("a");
    a.href = p.href; a.textContent = p.nom;
    if (p.id === ici) a.setAttribute("aria-current", "page");
    ins.appendChild(a);
  });
  // Depuis l'icône de l'écran d'accueil, il n'y a pas de bouton « recharger » : on en met un.
  if (autonome) {
    const r = document.createElement("button");
    r.type = "button"; r.className = "nav-adm__recharger"; r.textContent = "↻ Recharger"; r.setAttribute("aria-label", "Recharger la page");
    r.addEventListener("click", () => location.reload());
    ins.appendChild(r);
  }
  nav.appendChild(ins);
  script.parentNode.insertBefore(nav, script);

  // Garde-fou : si la page n'a toujours rien affiché après 10 secondes, on le dit et on propose de recharger.
  // La page signale qu'elle est prête par <html data-pret="1"> (dès que la connexion est connue).
  if (script.dataset.attente) setTimeout(() => {
    if (document.documentElement.dataset.pret || !window.FIREBASE_CONFIG) return;
    const p = document.createElement("div");
    p.className = "nav-adm__panne"; p.setAttribute("role", "alert");
    const t = document.createElement("span");
    t.textContent = navigator.onLine === false ? "Pas de connexion internet : vérifie le Wi-Fi." : "La page ne se charge pas.";
    const b = document.createElement("button");
    b.type = "button"; b.textContent = "Recharger"; b.addEventListener("click", () => location.reload());
    p.appendChild(t); p.appendChild(b);
    nav.parentNode.insertBefore(p, nav.nextSibling);
  }, 10000);
  const actif = ins.querySelector('[aria-current="page"]');
  if (actif && actif.scrollIntoView) setTimeout(() => { try { actif.scrollIntoView({ block: "nearest", inline: "center" }); } catch (e) { /* ancien navigateur */ } }, 0);
})();
