(() => {
  const root = document.getElementById("quiz");
  if (!root) return;
  const monat = root.dataset.variant === "monat";
  const stage = document.getElementById("quiz-stage");
  const profileBox = document.getElementById("profile-live");
  const meta = document.getElementById("quiz-meta");
  const bar = document.getElementById("quiz-bar");

  const articles = [
    { id: "fein", href: "/blog/feines-blondes-haar-alltagsroutine/", title: "Feines, blondes Haar im Alltag", text: "Leichte Routinen für Waschen, Föhnen und Bürsten." },
    { id: "kopfhaut", href: "/blog/kopfhautpflege-zu-hause-3-minuten-ritual/", title: "Wohltuende Kopfhautpflege zu Hause", text: "Ein ruhiges, kosmetisches 3-Minuten-Pflegeritual." },
    { id: "frizz", href: "/blog/frizz-trockene-spitzen-winter-pflegetipps/", title: "Frizz und trockene Spitzen im Winter", text: "Was Längen geschmeidiger hält: weniger Reibung und sanfter Schutz." },
    { id: "fettig", href: "/blog/fettiger-ansatz-milde-routine/", title: "Wenn der Ansatz schnell wieder glänzt", text: "Kurzer Ratgeber zu Waschrhythmus und milder Reinigung." }
  ];

  const core = [
    { id: "concern", title: "Welches Thema steht bei dir gerade vorne?", hint: "Wähle das Anliegen, das dich am meisten beschäftigt.", options: [
      ["trocken", "Trockene oder colorierte Längen", "Längen fühlen sich rau an oder sind gefärbt"],
      ["frizz", "Frizz und unruhige Locken", "Härchen stehen ab oder Locken wirken unruhig"],
      ["spliss", "Spliss und brüchige Spitzen", "Spitzen wirken gespalten oder brechen leicht"],
      ["fettig", "Ansatz, der schnell fettig wird", "Das Haar wirkt bald wieder unfrisch"],
      ["kopfhaut", "Kopfhaut, die sich trocken oder empfindlich anfühlt", "Ein kosmetisches Pflegeanliegen, keine Behandlung"],
      ["fuelle", "Haar, das weniger voll wirkt", "Als Pflegeanliegen, nicht als Behandlung"]
    ]},
    { id: "type", title: "Wie würdest du deinen Haartyp beschreiben?", hint: "Es geht um Stand und Beschaffenheit im Alltag.", options: [
      ["fein", "Fein und schnell flach", "Wenig Stand, wird leicht beschwert"],
      ["mittel", "Mittel und ausgeglichen", "Weder besonders fein noch kräftig"],
      ["kraeftig", "Kräftig", "Viel Haar, das mehr Pflege aufnehmen kann"],
      ["wellig", "Wellig oder lockig", "Natürliche Wellen oder Locken"]
    ]},
    { id: "scalp", title: "Wie fühlt sich deine Kopfhaut meistens an?", hint: "Eine Einordnung für die Pflege, keine Diagnose.", options: [
      ["ruhig", "Unauffällig", "Im Alltag ohne besonderen Hinweis"],
      ["trocken", "Trocken oder spannend", "Zieht oder fühlt sich rau an"],
      ["fettig", "Schnell fettig", "Der Ansatz glänzt bald wieder"],
      ["empfindlich", "Empfindlich", "Reagiert auf Reiben oder enge Frisuren"]
    ]},
    { id: "wash", title: "Wie oft wäschst du dein Haar?", hint: "Der Rhythmus hilft, die Routine ruhig zu halten.", options: [
      ["taeglich", "Täglich oder fast täglich", "Ohne Waschen fühlt es sich schnell unfrisch an"],
      ["zwei", "Zwei- bis dreimal pro Woche", "Ein üblicher Rhythmus"],
      ["selten", "Einmal pro Woche oder seltener", "Das Haar bleibt länger frisch"]
    ]},
    { id: "goal", title: "Was soll die Pflege vor allem unterstützen?", hint: "Ein Ziel reicht für die Empfehlung.", options: [
      ["stand", "Mehr Stand am Ansatz", "Das Haar soll leichter und luftiger wirken"],
      ["kopfhaut", "Ruhigere Kopfhautpflege", "Ein sauberes, angenehmes Gefühl"],
      ["glanz", "Mehr Geschmeidigkeit und Glanz", "Längen, die sich weicher anfühlen"],
      ["einfach", "Eine einfache Routine", "Wenige Schritte, die in den Tag passen"]
    ]}
  ];

  const extra = [
    { id: "path", title: "Soll die genauere Einordnung eher dem Weg für Frauen oder für Männer folgen?", hint: "Optional. Du kannst diesen Schritt überspringen.", options: [
      ["frau", "Eher für Frauen", "Mit Fragen zu Länge, Dicke und Coloration"],
      ["mann", "Eher für Männer", "Mit Fragen zu Länge, Styling und Zeit für die Routine"],
      ["egal", "Ohne diese Unterscheidung", "Die fünf Schritte reichen mir"]
    ]},
    { id: "length", title: "Wie lang ist dein Haar gerade?", options: [
      ["kurz", "Kurz", "Bis etwa zum Kinn"],
      ["mittel", "Mittellang", "Etwa bis zu den Schultern"],
      ["lang", "Lang", "Deutlich unter den Schultern"]
    ]},
    { id: "thickness", title: "Wie kräftig ist ein einzelnes Haar?", options: [
      ["fein", "Fein", "Dünn und leicht"],
      ["mittel", "Mittel", ""],
      ["kraeftig", "Kräftig", "Dick und fest"]
    ]},
    { id: "color", title: "Ist dein Haar coloriert oder aufgehellt?", options: [
      ["natur", "Unbehandelt", "Keine Coloration"],
      ["hell", "Aufgehellt", "Blondiert oder stark aufgehellt"],
      ["farbe", "Gefärbt oder getönt", "Farbe oder Tönung"]
    ]},
    { id: "heat", title: "Welche Wärme nutzt du beim Styling?", options: [
      ["foehn", "Föhn", ""],
      ["glatt", "Glätteisen oder Lockenstab", ""],
      ["keine", "Keine Wärme", ""]
    ]},
    { id: "budget", title: "Wie umfangreich soll die Routine sein?", options: [
      ["klein", "Das Wichtigste zuerst", "Wenige Schritte"],
      ["mittel", "Ausgewogen", "Reinigen, pflegen und schützen"],
      ["voll", "Die volle Routine", "Dieselben drei Schritte, etwas ausführlicher"]
    ]}
  ];

  const state = { view: "intro", index: 0, mode: "core", answers: {} };

  function list() { return state.mode === "extra" ? extra : core; }

  function scores() {
    const a = state.answers;
    const s = { volumen: 42, kopfhaut: 42, feuchtigkeit: 42, staerke: 42, glanz: 42 };
    const bump = (k, n) => { s[k] = Math.max(12, Math.min(92, s[k] + n)); };
    if (a.concern === "fuelle" || a.type === "fein" || a.goal === "stand") bump("volumen", 28);
    if (a.concern === "kopfhaut" || a.scalp === "trocken" || a.scalp === "empfindlich" || a.goal === "kopfhaut") bump("kopfhaut", 26);
    if (a.scalp === "fettig" || a.concern === "fettig") bump("kopfhaut", 18);
    if (a.concern === "trocken" || a.color === "hell" || a.color === "farbe") bump("feuchtigkeit", 28);
    if (a.concern === "spliss" || a.heat === "glatt") bump("staerke", 26);
    if (a.concern === "frizz" || a.goal === "glanz") bump("glanz", 24);
    if (a.wash === "taeglich") bump("feuchtigkeit", 8);
    if (a.thickness === "fein") bump("volumen", 10);
    return s;
  }

  function renderProfile() {
    const s = scores();
    const rows = [
      ["Volumen", s.volumen],
      ["Kopfhaut", s.kopfhaut],
      ["Feuchtigkeit", s.feuchtigkeit],
      ["Stärke", s.staerke],
      ["Glanz", s.glanz]
    ];
    profileBox.innerHTML = "<p class=\"eyebrow\">Live</p><h2>Dein Haar-Profil</h2><p class=\"hint-quiet\">Die Balken verändern sich mit jeder Antwort. Sie zeigen, wo die Pflege gerade mehr Aufmerksamkeit braucht.</p>" +
      rows.map((row) => "<div class=\"meter\"><div class=\"meter-top\"><span>" + row[0] + "</span><span>" + row[1] + "</span></div><div class=\"meter-track\"><span style=\"width:" + row[1] + "%\"></span></div></div>").join("");
  }

  function setBar(current, total) {
    bar.style.width = (total ? Math.round((current / total) * 100) : 0) + "%";
  }

  function optionButtons(q) {
    const selected = state.answers[q.id];
    return q.options.map((opt) => {
      const on = selected === opt[0];
      const small = opt[2] ? "<small>" + opt[2] + "</small>" : "";
      return '<button class="choice' + (on ? " is-on" : "") + '" type="button" aria-pressed="' + on + '" data-opt="' + opt[0] + '"><strong>' + opt[1] + "</strong>" + small + "</button>";
    }).join("");
  }

  function renderIntro() {
    meta.textContent = "Kostenlos · ohne Konto · ohne Kontaktdaten";
    setBar(0, 5);
    stage.innerHTML = "<h2>Fünf kurze Schritte zu deinem Haar-Profil</h2>" +
      "<p>Du tippst dein Anliegen, den Haartyp, die Kopfhaut, den Waschrhythmus und dein Ziel an. Neben den Fragen baut sich das Profil mit. Danach siehst du eine Empfehlung direkt auf HerzRaum.</p>" +
      "<div class=\"steps-row\" style=\"margin:1rem 0\">" +
      "<article class=\"soft-card\"><span class=\"step-num\">1–5</span><h3>Kurzer Weg</h3><p>Anliegen, Haartyp, Kopfhaut, Waschrhythmus und Ziel.</p></article>" +
      "<article class=\"soft-card\"><span class=\"step-num\">+</span><h3>Optional genauer</h3><p>Danach kannst du Länge, Dicke, Coloration, Wärme und Umfang ergänzen. Getrennte Wege für Frauen und Männer sind dabei möglich.</p></article>" +
      "<article class=\"soft-card\"><span class=\"step-num\">✓</span><h3>Ergebnis hier</h3><p>Empfehlung, drei Pflegeschritte und Ratgeber von HerzRaum. Nichts wird verschickt.</p></article>" +
      "</div>" +
      "<div class=\"quiz-nav\"><button class=\"btn\" type=\"button\" data-start=\"1\">Quiz starten</button></div>";
  }

  function renderQuestion() {
    const qs = list();
    const q = qs[state.index];
    const total = qs.length;
    const label = state.mode === "extra" ? "Optional genauer" : "Kurzes Quiz";
    meta.textContent = label + " · Schritt " + (state.index + 1) + " von " + total;
    setBar(state.index + 1, total);
    const lastCore = state.mode === "core" && state.index === core.length - 1;
    const lastExtra = state.mode === "extra" && state.index === extra.length - 1;
    let nextLabel = "Weiter";
    if (lastCore) nextLabel = "Ergebnis ansehen";
    if (lastExtra) nextLabel = "Ergebnis ansehen";
    stage.innerHTML = "<h2>" + q.title + "</h2>" +
      (q.hint ? '<p class="hint-quiet">' + q.hint + "</p>" : "") +
      '<div class="choice-list">' + optionButtons(q) + "</div>" +
      '<div class="quiz-nav">' +
      '<button class="btn btn-ghost" type="button" data-back="1">Zurück</button>' +
      '<button class="btn" type="button" data-next="1">' + nextLabel + "</button>" +
      (lastCore ? '<button class="btn btn-ghost" type="button" data-more="1">Optional genauer einordnen</button>' : "") +
      (state.mode === "extra" ? '<button class="btn btn-ghost" type="button" data-skip="1">Überspringen und Ergebnis zeigen</button>' : "") +
      "</div><p class=\"hint-quiet\" id=\"quiz-need\" hidden>Bitte tippe eine Antwort an.</p>";
  }

  function topic() {
    const a = state.answers;
    if (a.concern === "fettig") return "fettig";
    if (a.concern === "kopfhaut") return "kopfhaut";
    if (a.concern === "fuelle" || a.type === "fein" || a.goal === "stand" || a.thickness === "fein") return "fein";
    if (a.concern === "trocken" || a.concern === "frizz" || a.concern === "spliss") return "frizz";
    if (a.scalp === "fettig") return "fettig";
    if (a.scalp === "empfindlich" || a.goal === "kopfhaut") return "kopfhaut";
    return "frizz";
  }

  function recommendation(t) {
    if (t === "fein") return "Dein Profil spricht für leichte Pflege. Feines Haar bleibt luftiger, wenn Pflege vor allem in die Längen kommt und der Ansatz nicht beschwert wird.";
    if (t === "kopfhaut") return "Dein Profil legt den Schwerpunkt auf die Kopfhaut. Eine milde Reinigung, gründliches Ausspülen und ein kurzes, kosmetisches Ritual passen dazu.";
    if (t === "fettig") return "Dein Profil spricht für einen Ansatz, der schnell wieder glänzt. Eine milde Reinigung und ein ruhigerer Waschrhythmus passen dazu, ohne dass das Waschen jedes Mal kräftiger werden muss.";
    return "Dein Profil spricht für die Längen. Weniger Reibung, sanfte Feuchtigkeit und ein Schutz vor Hitze helfen bei trockenem Haar, Frizz und Spitzen.";
  }

  function routine(t) {
    const oily = state.answers.concern === "fettig" || state.answers.scalp === "fettig";
    let clean = oily
      ? "Wasche die Kopfhaut mild mit den Fingerkuppen und spüle gründlich aus. Häufigeres, kräftiges Waschen ist nicht automatisch angenehmer."
      : "Reinige die Kopfhaut mit lauwarmem Wasser und einer milden Wäsche. Die Längen nehmen den Schaum mit, ohne gerieben zu werden.";
    let care = t === "fein"
      ? "Gib Pflege sparsam in die Längen, nicht direkt an den Ansatz."
      : t === "kopfhaut"
        ? "Massiere die Kopfhaut kurz mit den Fingerkuppen und lass das Haar danach in Ruhe trocknen."
        : "Pflege Längen und Spitzen, besonders wenn sie sich trocken anfühlen. Tupfe das Haar, statt es zu rubbeln.";
    let protect = state.answers.budget === "klein"
      ? "Wenn die Routine kurz bleiben soll: sanft trocknen und Hitze nur, wenn sie nötig ist."
      : "Vor dem Föhnen hilft ein Schutzschritt. Weniger Hitze und weniger Reibung halten die Oberfläche ruhiger.";
    if (monat) {
      clean += oily
        ? " Als Richtung im MONAT®-Sortiment kann ein klärendes Shampoo passen, etwa aus der Linie Purifying Vinegar™."
        : " Als Richtung im MONAT®-Sortiment passt ein mildes Shampoo, abgestimmt auf Kopfhaut und Haartyp.";
      if (t === "frizz") care += " Für trockene Längen kann Renew™ aus dem MONAT®-Sortiment eine Pflegerichtung sein.";
      else if (t === "fein") care += " Für feines Haar eignet sich eine leichte Pflege aus dem MONAT®-Sortiment, die nicht beschwert.";
      else care += " Eine milde Pflege aus dem MONAT®-Sortiment kann den kosmetischen Schritt ergänzen.";
      protect += " Ein leichtes Öl wie REJUVENIQE® Oil kann die Längen geschmeidig halten.";
    }
    return [["Reinigen", clean], ["Pflegen", care], ["Schützen", protect]];
  }

  function labelOf(id) {
    const all = core.concat(extra);
    const q = all.find((item) => item.id === id);
    if (!q || !state.answers[id]) return "";
    const opt = q.options.find((o) => o[0] === state.answers[id]);
    return opt ? opt[1] : "";
  }


  function resultImage(concern, t) {
    if (concern === "kopfhaut" || concern === "fettig" || t === "kopfhaut" || t === "fettig") {
      return { src: "/images/topic-scalp-ritual.jpg", alt: "Holzbürste für die Kopfhaut neben einer Schale mit Blütenblättern auf hellem Leinen" };
    }
    if (concern === "fuelle" || t === "fein") {
      return { src: "/images/topic-fine-blonde.jpg", alt: "Helle, feine Haarsträhnen auf warmem Leinen, daneben ein kleiner Zweig" };
    }
    if (concern === "trocken" || concern === "frizz" || concern === "spliss" || t === "frizz") {
      return { src: "/images/topic-shine-ends.jpg", alt: "Glänzende braune Haarsträhnen auf hellem Leinen mit einem zartrosa Band" };
    }
    return { src: "/images/hero-still-life.jpg", alt: "Ruhiges Stillleben mit Holzkamm, Leinentuch, Eukalyptus und getrockneten Blüten auf warmem Beige" };
  }

  function seriesOffer(concern) {
    const renew = "https://fillalilla.mymonat.com/shop/products/renew-hydrating-system-6000006154?globallanguage=de&globalmarket=de";
    const advanced = "https://fillalilla.mymonat.com/shop/products/advanced-hydrating-system-6000006155?globallanguage=de&globalmarket=de";
    const beads = "https://fillalilla.mymonat.com/shop/products/rejuvabeads-6000005283?globallanguage=de&globalmarket=de";
    const revive = "https://fillalilla.mymonat.com/shop/products/volumizing-revive-shampoo-6000005359?globallanguage=de&globalmarket=de";
    const scalp = "https://fillalilla.mymonat.com/shop/products/monat-scalp-comfort-rebalancing-serum-6000004915?globallanguage=de&globalmarket=de";
    const vinegar = "https://fillalilla.mymonat.com/shop/products/purifying-vinegar-rinse-6000005287?globallanguage=de&globalmarket=de";
    const overview = "https://fillalilla.mymonat.com/shop?globallanguage=de&globalmarket=de";
    if (concern === "trocken") {
      const intro = "Zu trockenen oder colorierten Längen passen die beiden Feuchtigkeitsserien, die im deutschen Shop von Ines bestellbar sind.";
      return '<div class="result-card result-series" style="margin-top:1rem"><p class="ad-note">Werbung | Unabhängiger MONAT® Market Partner</p><h3>Direkt zur Serie</h3><p>' + intro + '</p><div class="serie-grid result-serie-grid">' +
        '<article class="serie-card"><img class="serie-photo" src="/images/topic-shine-ends.jpg" alt="Glänzende braune Haarsträhnen auf hellem Leinen mit einem zartrosa Band" width="1152" height="864"><p class="serie-kicker">Feuchtigkeitsserie</p><h3>Renew™ Feuchtigkeitssystem</h3><p>Dreiteilige Pflege für trockenes Haar mittlerer bis dicker Struktur.</p><p class="serie-link"><a class="btn" href="' + renew + '" rel="sponsored nofollow">Serie im Shop kaufen</a></p></article>' +
        '<article class="serie-card"><img class="serie-photo" src="/images/hero-still-life.jpg" alt="Ruhiges Stillleben mit Holzkamm, Leinentuch, Eukalyptus und getrockneten Blüten auf warmem Beige" width="1280" height="720"><p class="serie-kicker">Feuchtigkeitsserie</p><h3>Erweitertes Feuchtigkeitssystem</h3><p>Dreiteilige Pflege für trockenes Haar, mit Maske als drittem Schritt.</p><p class="serie-link"><a class="btn" href="' + advanced + '" rel="sponsored nofollow">Serie im Shop kaufen</a></p></article>' +
        '</div><p class="hint-quiet">Preise und Verfügbarkeit können sich ändern. Es gibt keine Kaufpflicht.</p></div>';
    }
    const picks = {
      frizz: {
        href: beads,
        kicker: "Pflege für Frizz und Spitzen",
        name: "REJUVABEADS®",
        text: "Die Anti-Frizz-Serien sind gerade nicht bestellbar. REJUVABEADS® ist im deutschen Shop von Ines bestellbar und für Frizz und Spitzen gedacht.",
        label: "REJUVABEADS® im Shop ansehen"
      },
      spliss: {
        href: beads,
        kicker: "Pflege für die Spitzen",
        name: "REJUVABEADS®",
        text: "REJUVABEADS® ist im deutschen Shop von Ines bestellbar und für die Spitzen gedacht.",
        label: "REJUVABEADS® im Shop ansehen"
      },
      fuelle: {
        href: revive,
        kicker: "Pflege für feines Haar",
        name: "Volumenspendendes Revive™ Shampoo",
        text: "Die Volumenserie ist gerade nicht bestellbar. Das volumenspendende Revive™ Shampoo ist im deutschen Shop von Ines bestellbar und für feines Haar gedacht.",
        label: "Revive™ Shampoo im Shop ansehen"
      },
      kopfhaut: {
        href: scalp,
        kicker: "Kopfhautpflege",
        name: "MONAT Scalp Comfort™ Ausgleichendes Serum",
        text: "Das Scalp Comfort™ Serum ist im deutschen Shop von Ines bestellbar und für die Kopfhautpflege gedacht.",
        label: "Scalp Comfort™ Serum im Shop ansehen"
      },
      fettig: {
        href: vinegar,
        kicker: "Reinigung bei öligem Ansatz",
        name: "Reinigende Essigspülung",
        text: "Die reinigende Essigspülung ist im deutschen Shop von Ines bestellbar und für Haar und Kopfhaut gedacht.",
        label: "Essigspülung im Shop ansehen"
      }
    };
    const pick = picks[concern];
    if (pick) {
      return '<div class="result-card result-series" style="margin-top:1rem"><p class="ad-note">Werbung | Unabhängiger MONAT® Market Partner</p><h3>Direkt zum Produkt</h3><p>' + pick.text + '</p><div class="serie-grid result-serie-grid">' +
        '<article class="serie-card"><p class="serie-kicker">' + pick.kicker + '</p><h3>' + pick.name + '</h3><p class="serie-link"><a class="btn" href="' + pick.href + '" rel="sponsored nofollow">' + pick.label + '</a></p></article>' +
        '</div><p class="hint-quiet">Preise und Verfügbarkeit können sich ändern. Es gibt keine Kaufpflicht.</p></div>';
    }
    return '<div class="result-card result-series" style="margin-top:1rem"><p class="ad-note">Werbung | Unabhängiger MONAT® Market Partner</p><h3>Zum Sortiment</h3><p>Die Übersicht von Ines’ Shop zeigt, welche Pflege gerade bestellbar ist.</p><p><a class="btn" href="' + overview + '" rel="sponsored nofollow">Zum MONAT®-Shop von Ines</a></p></div>';
  }

  function renderResult() {
    const t = topic();
    meta.textContent = "Auswertung auf HerzRaum";
    setBar(1, 1);
    const keys = ["concern", "type", "scalp", "wash", "goal", "path", "length", "thickness", "color", "heat", "budget"];
    const names = {
      concern: "Anliegen", type: "Haartyp", scalp: "Kopfhaut", wash: "Waschrhythmus", goal: "Ziel",
      path: "Genauerer Weg", length: "Länge", thickness: "Dicke", color: "Coloration", heat: "Wärme", budget: "Umfang"
    };
    const profile = keys.filter((k) => state.answers[k]).map((k) => '<div class="profile-item"><span>' + names[k] + "</span><strong>" + labelOf(k) + "</strong></div>").join("");
    const stepsHtml = routine(t).map((s, i) => '<div class="routine-step"><span class="step-num">' + (i + 1) + "</span><h3>" + s[0] + "</h3><p>" + s[1] + "</p></div>").join("");
    const primary = articles.find((a) => a.id === t) || articles[0];
    const others = articles.filter((a) => a.id !== primary.id);
    const otherGuides = others.map((a) => '<a class="soft-card" href="' + a.href + '"><span class="concern-kicker">Auch auf HerzRaum</span><h3>' + a.title + "</h3><p>" + a.text + "</p></a>").join("");
    const firstStep = '<div class="result-card" style="margin-top:1rem"><p class="eyebrow">Ratgeber</p><h3>Passender Artikel</h3><p>Der Artikel erklärt die Pflege im Alltag. Er bleibt ein zweiter Weg.</p><a class="soft-card" href="' + primary.href + '"><span class="concern-kicker">Passt zu deinem Ergebnis</span><h3>' + primary.title + "</h3><p>" + primary.text + '</p></a><p style="margin-top:1rem"><a class="btn btn-ghost" href="' + primary.href + '">Passenden Artikel lesen</a></p></div>';
    const shop = monat ? seriesOffer(state.answers.concern) : "";
    const pic = resultImage(state.answers.concern, t);
    const photo = '<figure class="result-photo-wrap"><img class="result-photo" src="' + pic.src + '" alt="' + pic.alt + '" width="1152" height="864"></figure>';
    stage.innerHTML = '<p class="pill-label">Ergebnis</p><h2>Deine Empfehlung</h2>' +
      photo +
      '<p>' + recommendation(t) + '</p>' +
      '<p class="hint-quiet">Kosmetische Einordnung, keine Diagnose und kein Versprechen zu einem Ergebnis.</p>' +
      '<div class="profile-grid" style="margin:1rem 0 1.2rem">' + profile + '</div>' +
      '<div class="result-card"><h3>Routine in drei Schritten</h3>' + stepsHtml + '</div>' +
      shop +
      firstStep +
      '<h3 style="margin-top:1.5rem">Weitere Ratgeber auf HerzRaum</h3><div class="guide-grid">' + otherGuides + '</div>' +
      '<div class="quiz-nav" style="margin-top:1.1rem">' +
      '<a class="btn" href="/beratung/">Zur Einordnung auf HerzRaum</a>' +
      '<a class="btn btn-ghost" href="/blog/">Zu den Ratgebern</a>' +
      '<button class="btn btn-ghost" type="button" data-restart="1">Quiz neu starten</button>' +
      '</div>' +
      '<p class="hint-quiet" style="margin-top:1rem">Wenn die Kopfhaut stark schmerzt, nässt oder sich Haarverlust plötzlich oder fleckig zeigt, gehört das in ärztliche Hände.</p>';
  }

  function render() {
    renderProfile();
    if (state.view === "intro") renderIntro();
    else if (state.view === "question") renderQuestion();
    else renderResult();
  }

  stage.addEventListener("click", (event) => {
    const btn = event.target.closest("button");
    if (!btn) return;
    if (btn.dataset.start) {
      state.view = "question"; state.mode = "core"; state.index = 0; render(); return;
    }
    if (btn.dataset.restart) {
      state.view = "intro"; state.mode = "core"; state.index = 0; state.answers = {}; render(); return;
    }
    if (btn.dataset.opt) {
      state.answers[list()[state.index].id] = btn.dataset.opt;
      render();
      return;
    }
    if (btn.dataset.back) {
      if (state.mode === "extra" && state.index === 0) {
        state.mode = "core"; state.index = core.length - 1; state.view = "question";
      } else if (state.view === "question" && state.index === 0) {
        state.view = "intro";
      } else if (state.view === "result") {
        state.view = "question";
      } else {
        state.index -= 1;
      }
      render();
      return;
    }
    if (btn.dataset.skip) {
      state.view = "result"; render(); return;
    }
    if (btn.dataset.more) {
      if (!state.answers[core[state.index].id]) {
        const need = document.getElementById("quiz-need");
        if (need) need.hidden = false;
        return;
      }
      state.mode = "extra"; state.index = 0; state.view = "question"; render(); return;
    }
    if (btn.dataset.next) {
      const q = list()[state.index];
      if (!state.answers[q.id]) {
        const need = document.getElementById("quiz-need");
        if (need) need.hidden = false;
        return;
      }
      if (state.index === list().length - 1) state.view = "result";
      else state.index += 1;
      render();
    }
  });

  const params = new URLSearchParams(location.search);
  if (params.get("beispiel") === "schritt") {
    state.view = "question";
    state.mode = "core";
    state.index = 2;
    state.answers = { concern: "trocken", type: "fein" };
  }
  if (params.get("beispiel") === "auswertung") {
    state.answers = { concern: "trocken", type: "fein", scalp: "trocken", wash: "zwei", goal: "glanz", length: "mittel", color: "natur" };
    state.view = "result";
  }
  if (params.get("beispiel") === "fettig") {
    state.answers = { concern: "fettig", type: "mittel", scalp: "fettig", wash: "taeglich", goal: "kopfhaut" };
    state.view = "result";
  }
  render();
})();
