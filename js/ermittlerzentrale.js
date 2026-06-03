const youtubeCases = [
  {
    title: "Das Horrorhaus von Höxter",
    description: "Ein deutscher True-Crime-Fall, der durch Manipulation, Gewalt und ein unscheinbares Haus schockierte.",
    category: "Deutschland",
    runtime: "13:01",
    thumbnail: "assets/images/thumbnails/thumbnail-hoexter.png",
    url: "https://youtu.be/HKFJVCp9y6o"
  },
  {
    title: "Gypsy Rose Blanchard",
    description: "Ein Fall voller Kontrolle, Krankheit, Manipulation und einem tödlichen Ausbruch.",
    category: "International",
    runtime: "15:08",
    thumbnail: "assets/images/thumbnails/thumbnail-gypsy-rose.png",
    url: "https://youtu.be/Qc7akQWWHBA"
  },
  {
    title: "Tara Calico",
    description: "Ein verschwundenes Mädchen, ein rätselhaftes Foto und eine Spur, die bis heute diskutiert wird.",
    category: "Vermisste",
    runtime: "17:53",
    thumbnail: "assets/images/thumbnails/thumbnail-tara.png",
    url: "https://youtu.be/kkxnur-wTG0"
  },
  {
    title: "Fritz Honka",
    description: "Ein dunkler Fall aus Hamburg, der bis heute erschüttert.",
    category: "Deutschland",
    runtime: "True Crime TV",
    thumbnail: "assets/images/thumbnails/thumbnail-honka.jpg",
    url: "#"
  }
];

const radarFindings = [
  "Spur entdeckt: alte Zeitungsausschnitte stimmen mit einer ungelösten Akte überein.",
  "Radar meldet Aktivität: ein Vermisstenfall wurde auf der Weltkarte markiert.",
  "Analyse abgeschlossen: auffälliges Muster zwischen mehreren Tatorten erkannt.",
  "Warnung: widersprüchliche Zeugenaussagen in einer historischen Akte.",
  "Neue Verbindung gefunden: Tatort, Uhrzeit und Reiseroute passen zu einer alten Spur.",
  "Archivsignal empfangen: ein alter Fall wurde neu klassifiziert.",
  "Cold-Case-Radar aktiv: mögliche Verbindung zwischen zwei Ländern erkannt."
];

const detectiveTypes = [
  {
    title: "Profiler",
    text: "Du erkennst Motive, Lügen und Verhaltensmuster schneller als andere. Du jagst nicht nur Spuren, du liest Menschen."
  },
  {
    title: "Spurensucher",
    text: "Du findest Details, die andere übersehen. Ein Abdruck, ein Satz, ein Schatten – für dich kann alles wichtig sein."
  },
  {
    title: "Archiv-Ermittler",
    text: "Du bist stark bei alten Akten. Während andere aufgeben, findest du in vergessenen Dokumenten neue Hinweise."
  },
  {
    title: "Cold-Case-Jäger",
    text: "Du bleibst ruhig, hartnäckig und geduldig. Genau deshalb bist du gefährlich für ungelöste Fälle."
  },
  {
    title: "Kartenanalyst",
    text: "Du erkennst Muster über Orte, Routen und Zeitachsen. Für dich erzählt jede Karte eine Geschichte."
  },
  {
    title: "Verhörstratege",
    text: "Du weißt, wann Schweigen mehr sagt als Worte. Deine Stärke liegt in psychologischem Druck und Geduld."
  }
];

const coldCaseAlerts = [
  {
    title: "AKTE 07 EMPFANGEN",
    text: "Vermisstenfall geöffnet. Letzter bekannter Aufenthaltsort: unbekannter Bahnhof. Status: ungeklärt."
  },
  {
    title: "AKTE 12 EMPFANGEN",
    text: "Serienmörder-Profil aktualisiert. Neue Verbindung zwischen mehreren Tatorten möglich."
  },
  {
    title: "AKTE 16 EMPFANGEN",
    text: "Bonusakte erkannt. Zugriff erst nach 10 gelösten Fällen vollständig freigegeben."
  },
  {
    title: "ARCHIVMELDUNG",
    text: "Neue alte Zeugenaussage digitalisiert. Relevanz: hoch. Prüfung empfohlen."
  },
  {
    title: "WELTKARTEN-HINWEIS",
    text: "Ein internationaler Fall wurde auf der True Crime Weltkarte markiert."
  }
];

function analyzeRandomCase() {
  const text = document.getElementById("caseAnalyzerText");
  const progress = document.getElementById("caseAnalyzerProgress");
  const resultBox = document.getElementById("analyzerResult");

  const steps = [
    "TRUE CRIME TV Archiv wird geöffnet...",
    "Videodaten werden durchsucht...",
    "Thumbnails werden abgeglichen...",
    "Fallrelevanz wird analysiert...",
    "Empfehlung wird erstellt..."
  ];

  let step = 0;
  let percent = 0;

  text.textContent = steps[0];
  progress.style.width = "0%";

  const interval = setInterval(function () {
    percent += 20;
    progress.style.width = percent + "%";

    if (step < steps.length) {
      text.textContent = steps[step];
      step++;
    }

    if (percent >= 100) {
      clearInterval(interval);

      const selectedCase = youtubeCases[Math.floor(Math.random() * youtubeCases.length)];

      document.getElementById("analyzedCaseImage").src = selectedCase.thumbnail;
      document.getElementById("analyzedCaseImage").alt = selectedCase.title;

      document.getElementById("analyzedCaseCategory").textContent = selectedCase.category;
      document.getElementById("analyzedCaseTitle").textContent = selectedCase.title;
      document.getElementById("analyzedCaseDescription").textContent = selectedCase.description;
      document.getElementById("analyzedCaseCategoryBox").textContent = selectedCase.category;
      document.getElementById("analyzedCaseRuntime").textContent = selectedCase.runtime;

      const button = document.getElementById("analyzedCaseButton");
      button.href = selectedCase.url;

      if (selectedCase.url === "#") {
        button.textContent = "Video-Link später eintragen";
        button.classList.add("disabled-case-link");
      } else {
        button.textContent = "Fall auf YouTube ansehen";
        button.classList.remove("disabled-case-link");
      }

      resultBox.classList.add("loaded");
      text.textContent = "Analyse abgeschlossen. Fall wurde geladen.";
    }
  }, 450);
}

function scanRadar() {
  const radarTitle = document.getElementById("radarTitle");
  const radarText = document.getElementById("radarText");
  const progressFill = document.getElementById("scanProgressFill");
  const radarCard = document.querySelector(".radar-card");

  radarTitle.textContent = "Scan läuft...";
  radarText.textContent = "Archivdaten werden durchsucht. Spuren werden abgeglichen.";
  progressFill.style.width = "0%";
  radarCard.classList.add("radar-active");

  let progress = 0;

  const scanInterval = setInterval(function () {
    progress += 10;
    progressFill.style.width = progress + "%";

    if (progress >= 100) {
      clearInterval(scanInterval);

      const finding = radarFindings[Math.floor(Math.random() * radarFindings.length)];

      radarTitle.textContent = "Spur entdeckt";
      radarText.textContent = finding;
      radarCard.classList.remove("radar-active");
    }
  }, 180);
}

function generateDetectiveType() {
  const scanText = document.getElementById("detectiveScanText");
  const title = document.getElementById("detectiveTypeTitle");
  const text = document.getElementById("detectiveTypeText");

  const scanSteps = [
    "Fingerabdrücke werden verglichen...",
    "Tatortverhalten wird analysiert...",
    "Psychologisches Profil wird erstellt...",
    "Archivdaten werden abgeglichen...",
    "Ermittlerinstinkt wird bewertet...",
    "Profil abgeschlossen."
  ];

  title.textContent = "Analyse läuft...";
  text.textContent = "Bitte warten. Das System erstellt dein Ermittlerprofil.";

  let step = 0;

  const scanInterval = setInterval(function () {
    scanText.textContent = scanSteps[step];
    step++;

    if (step >= scanSteps.length) {
      clearInterval(scanInterval);

      const result = detectiveTypes[Math.floor(Math.random() * detectiveTypes.length)];

      title.textContent = result.title;
      text.textContent = result.text;
      scanText.textContent = "ERGEBNIS GESPEICHERT";
    }
  }, 550);
}

function generateColdCaseAlert() {
  const alertTitle = document.getElementById("alertTitle");
  const alertText = document.getElementById("alertText");

  const alertSteps = [
    "Signal empfangen...",
    "Archiv wird geöffnet...",
    "Akte wird entschlüsselt...",
    "Meldung wird geladen..."
  ];

  let step = 0;

  alertTitle.textContent = "Eingehende Meldung...";
  alertText.textContent = alertSteps[0];

  const alertInterval = setInterval(function () {
    alertText.textContent = alertSteps[step];
    step++;

    if (step >= alertSteps.length) {
      clearInterval(alertInterval);

      const alert = coldCaseAlerts[Math.floor(Math.random() * coldCaseAlerts.length)];

      alertTitle.textContent = alert.title;
      alertText.textContent = alert.text;
    }
  }, 500);
}