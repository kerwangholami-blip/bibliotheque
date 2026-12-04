// Index biblique : les 66 livres de la Bible protestante, lecture et comparaison de références.
// Partagé entre l'outil du Mac (web/) et la page du téléphone (copié par publication.py).
// Abréviations affichées : usage français courant (type Segond 21) ; à la saisie, on accepte
// aussi les noms complets, les débuts de noms, « Ge », « 1 Co », « I Jean », etc.
(function () {
  "use strict";
  // [num, abréviation, nom, testament, chapitres, alias (sans accents, minuscules)]
  const DONNEES = [
    [0, "Gn", "Genèse", "AT", 50, "ge gen gn"], [0, "Ex", "Exode", "AT", 40, "ex exo"],
    [0, "Lv", "Lévitique", "AT", 27, "lv lev le"], [0, "Nb", "Nombres", "AT", 36, "nb nom no"],
    [0, "Dt", "Deutéronome", "AT", 34, "dt deut de"], [0, "Jos", "Josué", "AT", 24, "jos js"],
    [0, "Jg", "Juges", "AT", 21, "jg ju"], [0, "Rt", "Ruth", "AT", 4, "rt ru"],
    [1, "1S", "1 Samuel", "AT", 31, "s sa sam"], [2, "2S", "2 Samuel", "AT", 24, "s sa sam"],
    [1, "1R", "1 Rois", "AT", 22, "r ro rs"], [2, "2R", "2 Rois", "AT", 25, "r ro rs"],
    [1, "1Ch", "1 Chroniques", "AT", 29, "ch chr"], [2, "2Ch", "2 Chroniques", "AT", 36, "ch chr"],
    [0, "Esd", "Esdras", "AT", 10, "esd"], [0, "Né", "Néhémie", "AT", 13, "ne neh"],
    [0, "Est", "Esther", "AT", 10, "est"], [0, "Jb", "Job", "AT", 42, "jb"],
    [0, "Ps", "Psaumes", "AT", 150, "ps psa psaume"], [0, "Pr", "Proverbes", "AT", 31, "pr pro prov"],
    [0, "Ec", "Ecclésiaste", "AT", 12, "ec ecc eccl qo qoh qohelet"], [0, "Ct", "Cantique des cantiques", "AT", 8, "ct ca cant cantique"],
    [0, "És", "Ésaïe", "AT", 66, "es is isa isaie"], [0, "Jr", "Jérémie", "AT", 52, "jr je jer"],
    [0, "Lm", "Lamentations", "AT", 5, "lm la lam"], [0, "Éz", "Ézéchiel", "AT", 48, "ez eze"],
    [0, "Dn", "Daniel", "AT", 12, "dn da dan"], [0, "Os", "Osée", "AT", 14, "os"],
    [0, "Jl", "Joël", "AT", 4, "jl joe"], [0, "Am", "Amos", "AT", 9, "am"],
    [0, "Ab", "Abdias", "AT", 1, "ab abd"], [0, "Jon", "Jonas", "AT", 4, "jon"],
    [0, "Mi", "Michée", "AT", 7, "mi"], [0, "Na", "Nahum", "AT", 3, "na"],
    [0, "Ha", "Habacuc", "AT", 3, "ha hab"], [0, "So", "Sophonie", "AT", 3, "so"],
    [0, "Ag", "Aggée", "AT", 2, "ag"], [0, "Za", "Zacharie", "AT", 14, "za"],
    [0, "Ml", "Malachie", "AT", 4, "ml mal"],
    [0, "Mt", "Matthieu", "NT", 28, "mt mat matt"], [0, "Mc", "Marc", "NT", 16, "mc mr"],
    [0, "Lc", "Luc", "NT", 24, "lc lu"], [0, "Jn", "Jean", "NT", 21, "jn"],
    [0, "Ac", "Actes", "NT", 28, "ac act"], [0, "Rm", "Romains", "NT", 16, "rm ro rom"],
    [1, "1Co", "1 Corinthiens", "NT", 16, "co cor"], [2, "2Co", "2 Corinthiens", "NT", 13, "co cor"],
    [0, "Ga", "Galates", "NT", 6, "ga gal"], [0, "Ep", "Éphésiens", "NT", 6, "ep eph"],
    [0, "Ph", "Philippiens", "NT", 4, "ph phi phil"], [0, "Col", "Colossiens", "NT", 4, "col"],
    [1, "1Th", "1 Thessaloniciens", "NT", 5, "th thes thess"], [2, "2Th", "2 Thessaloniciens", "NT", 3, "th thes thess"],
    [1, "1Tm", "1 Timothée", "NT", 6, "tm ti tim"], [2, "2Tm", "2 Timothée", "NT", 4, "tm ti tim"],
    [0, "Tt", "Tite", "NT", 3, "tt"], [0, "Phm", "Philémon", "NT", 1, "phm"],
    [0, "Hé", "Hébreux", "NT", 13, "he heb"], [0, "Jc", "Jacques", "NT", 5, "jc ja jac"],
    [1, "1P", "1 Pierre", "NT", 5, "p pi pe"], [2, "2P", "2 Pierre", "NT", 3, "p pi pe"],
    [1, "1Jn", "1 Jean", "NT", 5, "jn j"], [2, "2Jn", "2 Jean", "NT", 1, "jn j"], [3, "3Jn", "3 Jean", "NT", 1, "jn j"],
    [0, "Jd", "Jude", "NT", 1, "jd"], [0, "Ap", "Apocalypse", "NT", 22, "ap apo"],
  ];
  const sans = (t) => String(t || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const LIVRES = DONNEES.map(([num, abr, nom, t, ch, alias], i) => ({
    i, num, abr, nom, t, ch,
    cle: sans(nom).replace(/^[123]\s*/, "").replace(/[^a-z]/g, ""),  // nom sans numéro
    alias: alias.split(" "),
  }));
  const PAR_ABR = new Map(LIVRES.map((l) => [l.abr, l]));

  // Trouve un livre à partir du numéro (0 si aucun) et du nom tapé.
  function trouverLivre(num, nom) {
    const n = sans(nom).replace(/[^a-z]/g, "");
    if (!n) return null;
    const candidats = LIVRES.filter((l) => l.num === num);
    const exact = candidats.filter((l) => l.alias.includes(n) || l.cle === n);
    if (exact.length) return exact[0];
    const debut = candidats.filter((l) => n.length >= 2 && l.cle.startsWith(n));
    return debut.length === 1 ? debut[0] : null;
  }

  // Sépare « 1 Co », « I Jean », « 1re Pierre », « Cantique des cantiques » en (numéro, nom).
  function decouperNom(t) {
    let s = t.trim(), num = 0, m;
    if ((m = s.match(/^([123])\s*(?:er|re|e|ère)?\s*(?=[^\d\s])/i))) { num = Number(m[1]); s = s.slice(m[0].length); }
    else if ((m = s.match(/^(iii|ii|i)\s+(?=[a-zà-ÿ])/i))) { num = m[1].length; s = s.slice(m[0].length); }
    return [num, s.replace(/\.$/, "").trim()];
  }

  const VERSET_MAX = 999;
  function bornes(r) {
    if (!r.c1) return [0, 999999];
    const debut = r.c1 * 1000 + (r.v1 || 0);
    let fin;
    if (r.v2) fin = (r.c2 || r.c1) * 1000 + r.v2;
    else if (r.c2) fin = r.c2 * 1000 + VERSET_MAX;
    else if (r.v1) fin = r.c1 * 1000 + r.v1;
    else fin = r.c1 * 1000 + VERSET_MAX;
    return [debut, fin];
  }

  // « 9 », « 9.1 », « 9.1-5 », « 9-11 », « 9.1-10.4 », « 1 à 4 » (séparateur de verset : . , ou :)
  const RE_PLAGE = /^(\d+)(?:[.:,](\d+))?\s*[a-z]{0,2}\s*(?:(?:-|–|—|à)\s*(\d+)(?:[.:,](\d+))?\s*[a-z]{0,2})?$/i;
  function lirePlage(livre, t) {
    const m = t.trim().match(RE_PLAGE);
    if (!m) return null;
    let [c1, v1, x, y] = m.slice(1).map((v) => (v ? Number(v) : 0));
    let c2 = 0, v2 = 0;
    if (livre.ch === 1 && !v1) { // livre d'un seul chapitre : « Jd 5 » = verset 5
      return { c1: 1, v1: c1, c2: 0, v2: x || 0 };
    }
    if (x && y) { c2 = x; v2 = y; } else if (x) { if (v1) v2 = x; else c2 = x; }
    return { c1, v1, c2, v2 };
  }

  function formatPlage(livre, r) {
    if (!r.c1) return livre.abr;
    if (livre.ch === 1 && r.c1 === 1 && r.v1) return livre.abr + " " + r.v1 + (r.v2 ? "-" + r.v2 : "");
    let s = livre.abr + " " + r.c1 + (r.v1 ? "." + r.v1 : "");
    if (r.c2 && r.v2) s += "-" + r.c2 + "." + r.v2;
    else if (r.c2) s += "-" + r.c2;
    else if (r.v2) s += "-" + r.v2;
    return s;
  }

  // Analyse un texte comme « Rm 9-11 ; Ps 23 ; Daniel ; Os-Ml ; Jean 3.16, 5 ».
  // Renvoie { refs: [{livre, c1, v1, c2, v2, debut, fin}], texte: forme normalisée, erreurs: [] }.
  // « Abdias, Joël, Amos » ou « Rm 8, 1 Co 13 » : une virgule suivie d'un nom de livre sépare deux passages.
  // Sinon elle reste dans le passage (« Jn 3,16 », « Rm 9.1, 5 »).
  function separerVirgules(morceau) {
    const bouts = morceau.split(/(\s*,\s*)/);
    const res = [bouts[0]];
    for (let i = 1; i < bouts.length; i += 2) {
      const suite = bouts[i + 1] || "";
      const m = suite.match(/^([1-3]?\s*(?:er|re|e|ère)?\s*[^\d]+?)\s*(\d.*)?$/i);
      if (m && /[a-zà-ÿ]{2}/i.test(m[1]) && trouverLivre(...decouperNom(m[1]))) res.push(suite);
      else res[res.length - 1] += bouts[i] + suite;
    }
    return res;
  }

  function analyser(texte) {
    const refs = [], morceaux = [], erreurs = [];
    String(texte || "").split(/\s*;\s*/).flatMap(separerVirgules).map((m) => m.trim()).filter(Boolean).forEach((morceau) => {
      // plage de livres entiers : « Os-Ml », « Matthieu à Jean »
      const g = morceau.match(/^([1-3]?\s*[^\d\s][^\d]*?)\s*(?:-|–|—|\sà\s)\s*([1-3]?\s*[^\d\s][^\d]*)$/i);
      if (g) {
        const a = trouverLivre(...decouperNom(g[1])), b = trouverLivre(...decouperNom(g[2]));
        if (a && b && a.i <= b.i) {
          for (let i = a.i; i <= b.i; i++) refs.push({ livre: LIVRES[i], c1: 0, v1: 0, c2: 0, v2: 0, debut: 0, fin: 999999 });
          morceaux.push(a.abr + "-" + b.abr);
          return;
        }
      }
      const m = morceau.match(/^([1-3]?\s*(?:er|re|e|ère)?\s*[^\d]+?)\s*(\d.*)?$/i);
      const livre = m && trouverLivre(...decouperNom(m[1]));
      if (!livre) { erreurs.push("« " + morceau + " » : livre non reconnu"); morceaux.push(morceau); return; }
      if (!m[2]) {
        refs.push({ livre, c1: 0, v1: 0, c2: 0, v2: 0, debut: 0, fin: 999999 });
        morceaux.push(livre.abr);
        return;
      }
      const formes = [];
      for (const bout of m[2].split(/\s*,\s+|\s+et\s+/)) {
        const r = lirePlage(livre, bout);
        if (!r) { erreurs.push("« " + morceau + " » : passage non compris"); formes.length = 0; break; }
        const chMax = Math.max(r.c1, r.c2 || 0);
        if (chMax > livre.ch) erreurs.push(`${livre.nom} n'a que ${livre.ch} chapitre${livre.ch > 1 ? "s" : ""}`);
        const [debut, fin] = bornes(r);
        if (fin < debut) erreurs.push("« " + morceau + " » : la fin est avant le début");
        refs.push({ livre, ...r, debut, fin });
        formes.push(formatPlage(livre, r));
      }
      // « Rm 9.1, Rm 11 » → « Rm 9.1, 11 »
      morceaux.push(formes.length ? formes[0] + formes.slice(1).map((f) => ", " + f.slice(livre.abr.length + 1)).join("") : morceau);
    });
    return { refs, texte: morceaux.join("; "), erreurs };
  }

  // Forme longue lisible : « Romains 9-11 ; Psaume 23 »
  function enClair(texte) {
    return analyser(texte).texte.split("; ").map((m) => {
      const [abr, ...reste] = m.split(" ");
      const plage = abr.split("-");
      if (plage.length === 2 && PAR_ABR.has(plage[0]) && PAR_ABR.has(plage[1]) && !reste.length)
        return PAR_ABR.get(plage[0]).nom + " à " + PAR_ABR.get(plage[1]).nom;
      const l = PAR_ABR.get(abr);
      if (!l) return m;
      return [l.abr === "Ps" && reste.length && !/[-,]/.test(reste.join(" ").split(".")[0]) ? "Psaume" : l.nom, ...reste].join(" ");
    }).join(" ; ");
  }

  // Les références de « texte » qui recoupent au moins une référence de « recherche ».
  function recoupements(texte, recherche) {
    const q = typeof recherche === "string" ? analyser(recherche).refs : recherche;
    return analyser(texte).refs.filter((r) =>
      q.some((s) => s.livre === r.livre && r.debut <= s.fin && s.debut <= r.fin));
  }

  // ---------------------------------------------------------- propositions automatiques

  // Indices Dewey (DDC 23) des livres bibliques → passage. Vérifiés avec web/dewey.json.
  const DEWEY = {
    "222": "Gn-Est", "222.1": "Gn-Dt", "222.11": "Gn", "222.12": "Ex", "222.13": "Lv", "222.14": "Nb",
    "222.15": "Dt", "222.2": "Jos", "222.32": "Jg", "222.35": "Rt", "222.4": "1S-2S", "222.43": "1S",
    "222.44": "2S", "222.5": "1R-2R", "222.53": "1R", "222.54": "2R", "222.6": "1Ch-2Ch", "222.63": "1Ch",
    "222.64": "2Ch", "222.7": "Esd", "222.8": "Né", "222.9": "Est",
    "223": "Jb-Ct", "223.1": "Jb", "223.2": "Ps", "223.7": "Pr", "223.8": "Ec", "223.9": "Ct",
    "224": "És-Ml", "224.1": "És", "224.2": "Jr", "224.3": "Lm", "224.4": "Éz", "224.5": "Dn", "224.6": "Os",
    "224.7": "Jl", "224.8": "Am", "224.9": "Os-Ml", "224.91": "Ab", "224.92": "Jon", "224.93": "Mi",
    "224.94": "Na", "224.95": "Ha", "224.96": "So", "224.97": "Ag", "224.98": "Za", "224.99": "Ml",
    "226": "Mt-Ac", "226.1": "Mt-Jn", "226.2": "Mt", "226.3": "Mc", "226.4": "Lc", "226.5": "Jn", "226.6": "Ac",
    "226.7": "Mt-Jn", "226.8": "Mt-Jn", "226.9": "Mt 5-7", "226.93": "Mt 5.3-12", "226.96": "Mt 6.9-13",
    "227": "Rm-Jd", "227.1": "Rm", "227.2": "1Co", "227.3": "2Co", "227.4": "Ga", "227.5": "Ep", "227.6": "Ph",
    "227.7": "Col", "227.81": "1Th", "227.82": "2Th", "227.83": "1Tm", "227.84": "2Tm", "227.85": "Tt",
    "227.86": "Phm", "227.87": "Hé", "227.91": "Jc", "227.92": "1P", "227.93": "2P", "227.94": "1Jn",
    "227.95": "2Jn", "227.96": "3Jn", "227.97": "Jd", "228": "Ap",
  };
  function deDewey(code) {
    const c = String(code || "").replace(/[^\d.]/g, "");
    for (let n = c.length; n >= 3; n--) if (DEWEY[c.slice(0, n)]) return DEWEY[c.slice(0, n)];
    return "";
  }

  // Noms cherchés dans les titres (français et anglais). Les noms qui sont aussi des prénoms
  // ou des mots courants ne servent que pour les livres classés « biblique » (Dewey 22x, etc.).
  const SURS = {
    Gn: "genese genesis", Ex: "exode exodus", Lv: "levitique leviticus", Dt: "deuteronome deuteronomy",
    Jos: "josue joshua", Ps: "psaumes psaume psalms psalm", Ec: "ecclesiaste ecclesiastes qohelet",
    Ct: "cantique des cantiques|song of songs|song of solomon", "És": "esaie isaie isaiah",
    Jr: "jeremie jeremiah", Lm: "lamentations", "Éz": "ezechiel ezekiel", Os: "osee hosea", Ab: "abdias obadiah",
    Ha: "habacuc habakkuk", So: "sophonie zephaniah", Ag: "aggee haggai", Za: "zacharie zechariah",
    Ml: "malachie malachi", Rm: "romains romans", Ga: "galates galatians", Ep: "ephesiens ephesians",
    Ph: "philippiens philippians", Col: "colossiens colossians", Phm: "philemon", "Hé": "hebreux hebrews",
    Ap: "apocalypse", Esd: "esdras ezra", "Né": "nehemie nehemiah", Mt: "matthew",
  };
  const AMBIGUS = {
    Nb: "nombres", Jg: "juges judges", Rt: "ruth", Est: "esther", Jb: "job", Pr: "proverbes proverbs",
    Dn: "daniel", Jl: "joel", Am: "amos", Jon: "jonas jonah", Mi: "michee micah", Na: "nahum",
    Mt: "matthieu", Mc: "marc mark", Lc: "luc luke", Jn: "jean john", Ac: "actes acts", Tt: "tite titus",
    Jc: "jacques james", Jd: "jude", Ap: "revelation", Nb: "nombres numbers",
  };
  const NUMEROTES = { // nom sans numéro → abréviation de base (« 1 Corinthiens », « 2 Timothy »)
    samuel: "S", rois: "R", kings: "R", chroniques: "Ch", chronicles: "Ch", corinthiens: "Co", corinthians: "Co",
    thessaloniciens: "Th", thessalonians: "Th", timothee: "Tm", timothy: "Tm", pierre: "P", peter: "P",
    jean: "Jn", john: "Jn",
  };
  function chercherNoms(table, titre) {
    const trouves = [];
    for (const [abr, noms] of Object.entries(table)) {
      for (const nom of noms.split(noms.includes("|") ? "|" : " ")) {
        const re = new RegExp("(^|[^a-z0-9])" + nom.replace(/ /g, "\\s+") + "(?![a-z])(\\s*(\\d+)(\\s*(?:-|–|à|a|to)\\s*(\\d+))?)?");
        const m = titre.match(re);
        if (m) { trouves.push({ abr, index: m.index, c1: m[3], c2: m[5] }); break; }
      }
    }
    return trouves;
  }
  function deTitre(titreBrut, biblique) {
    const titre = sans(titreBrut).replace(/[’']/g, " ");
    let trouves = chercherNoms(SURS, titre);
    if (biblique) trouves = trouves.concat(chercherNoms(AMBIGUS, titre));
    // livres numérotés : seulement avec le numéro devant (« 1 Corinthiens », « 2 Timothy »)
    for (const m of titre.matchAll(/(^|[^a-z0-9])([123])\s*(?:er|re|e)?\s+([a-z]+)/g)) {
      const base = NUMEROTES[m[3]];
      if (base && PAR_ABR.has(m[2] + base)) trouves.push({ abr: m[2] + base, index: m.index });
    }
    // « Jean » précédé d'un numéro n'est pas l'évangile
    trouves = trouves.filter((t) => !(t.abr === "Jn" && trouves.some((u) => /^\dJn$/.test(u.abr))));
    // « Timothy and Titus », « The Thessalonians Epistles » : sans numéro, les deux lettres
    for (const [re, base] of [[/timoth/, "Tm"], [/thessalon/, "Th"], [/corinth/, "Co"]]) {
      if (re.test(titre) && !trouves.some((t) => t.abr.endsWith(base) && /^\d/.test(t.abr)))
        trouves.push({ abr: "1" + base + "-2" + base, index: titre.search(re) });
    }
    const vus = new Set();
    return trouves.sort((a, b) => a.index - b.index).filter((t) => !vus.has(t.abr) && vus.add(t.abr)).map((t) => {
      const l = PAR_ABR.get(t.abr);
      if (!l || !t.c1) return t.abr;
      const c1 = Number(t.c1), c2 = Number(t.c2 || 0);
      if (c1 > l.ch || c2 > l.ch || (c2 && c2 < c1)) return t.abr;
      return t.abr + " " + c1 + (c2 ? "-" + c2 : "");
    });
  }

  // Proposition pour un livre de la bibliothèque (null si rien de sûr).
  const SOUS_GENRES_BIBLIQUES = ["commentaire biblique", "bible", "introduction a la bible", "outils bibliques", "predication"];
  function proposer(l) {
    if (l.genre && l.genre !== "Chrétien") return "";
    const dewey = String(l.dewey || "");
    if (/^220/.test(dewey)) return ""; // Bibles complètes et ouvrages sur toute la Bible
    const biblique = /^22[2-8]/.test(dewey) || SOUS_GENRES_BIBLIQUES.includes(sans(l.sousgenre));
    const parTitre = deTitre(l.titre || "", biblique);
    const parDewey = deDewey(dewey);
    // la Dewey donne le livre ; le titre peut préciser (chapitres, livre d'un groupe) ou en ajouter
    const deweyRefs = analyser(parDewey).refs;
    const titreRefs = analyser(parTitre.join("; ")).refs;
    const dans = (a, b) => a.length && a.every((x) => b.some((y) => y.livre === x.livre));
    let morceaux;
    if (!parDewey) morceaux = parTitre;
    else if (dans(deweyRefs, titreRefs) || (deweyRefs.length > 1 && dans(titreRefs, deweyRefs))
      || parTitre.some((t) => / \d/.test(t) && dans(analyser(t).refs, deweyRefs))) morceaux = parTitre;
    else morceaux = [parDewey, ...parTitre.filter((t) => !dans(analyser(t).refs, deweyRefs))];
    const texte = analyser([...new Set(morceaux)].join("; ")).texte;
    return texte;
  }

  window.Bible = { LIVRES, PAR_ABR, analyser, enClair, recoupements, deDewey, deTitre, proposer, sans };
})();
