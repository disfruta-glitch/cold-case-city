let foundClues = 0;

let crimeSceneSolved = false;
let interrogationSolved = false;
let pinboardSolved = false;
let dnaSolved = false;
let timelineSolved = false;

/* =========================
   TATORTTISCH
========================= */

const evidenceData = {
  photo: {
    text: "Auf dem Tatortfoto fällt ein offenes Fenster auf. Möglicher Fluchtweg.",
    important: true
  },

  note: {
    text: "Der Notizzettel enthält nur eine Einkaufsliste.",
    important: false
  },

  key: {
    text: "Der alte Schlüssel passt möglicherweise zum Hintereingang.",
    important: true
  },

  watch: {
    text: "Die Uhr blieb exakt um 21:17 Uhr stehen.",
    important: true
  },

  shoe: {
    text: "Der Schuhabdruck liefert aktuell keine verwertbare Spur.",
    important: false
  },

  glass: {
    text: "Glasfragment unbekannter Herkunft gefunden.",
    important: false
  }
};

const foundImportantEvidence = [];

function inspectEvidence(id) {

  const evidence = evidenceData[id];

  document.getElementById("clueText").textContent =
    evidence.text;

  if (
    evidence.important &&
    !foundImportantEvidence.includes(id)
  ) {

    foundImportantEvidence.push(id);

    const slots = [
      "clueSlot1",
      "clueSlot2",
      "clueSlot3"
    ];

    document.getElementById(
      slots[foundImportantEvidence.length - 1]
    ).textContent =
      "Hinweis gesichert";

    foundClues++;

    updateLaborStats();
  }
}

function solveCrimeScene() {

  if (crimeSceneSolved) {
    return;
  }

  if (foundImportantEvidence.length < 3) {

    document.getElementById("clueText").textContent =
      "Es fehlen noch wichtige Hinweise.";

    return;
  }

  crimeSceneSolved = true;

  rewardXP(50);

  document.getElementById("clueText").textContent =
    "Tatort erfolgreich rekonstruiert. +50 XP";
}

/* =========================
   VERHÖR
========================= */

function chooseSuspect(name) {

  const result =
    document.getElementById("suspectResult");

  if (interrogationSolved) {
    return;
  }

  if (name === "sven") {

    interrogationSolved = true;

    rewardXP(25);

    result.textContent =
      "Richtig. Die Schlüsselspur widerspricht seiner Aussage.";

  } else {

    result.textContent =
      "Diese Aussage passt zu den Spuren.";
  }
}

/* =========================
   COMPUTER
========================= */

function searchTerminal() {

  const input =
    document.getElementById("terminalInput")
      .value
      .toLowerCase();

  const output =
    document.getElementById("terminalOutput");

  if (input.includes("uhr")) {

    output.innerHTML +=
      "<br>> Treffer: Uhr stoppte um 21:17 Uhr.";

    rewardXP(10);
    return;
  }

  if (input.includes("schlüssel")) {

    output.innerHTML +=
      "<br>> Treffer: Hintereingang könnte geöffnet worden sein.";

    rewardXP(10);
    return;
  }

  if (input.includes("hintereingang")) {

    output.innerHTML +=
      "<br>> Treffer: Tür wurde nicht gewaltsam geöffnet.";

    rewardXP(10);
    return;
  }

  output.innerHTML +=
    "<br>> Keine relevanten Daten gefunden.";
}

/* =========================
   PINNWAND
========================= */

let selectedPins = [];
let solvedConnections = [];

const validConnections = [
  ["key", "backdoor"],
  ["watch", "time2117"],
  ["window", "escape"]
];

function selectPin(id, element) {

  element.classList.add("selected-pin");

  selectedPins.push({
    id,
    element
  });

  if (selectedPins.length < 2) {
    return;
  }

  const first = selectedPins[0];
  const second = selectedPins[1];

  const valid =
    validConnections.some(connection =>
      connection.includes(first.id) &&
      connection.includes(second.id)
    );

  const slotIds = [
    "connectionSlot1",
    "connectionSlot2",
    "connectionSlot3"
  ];

  const text =
    document.getElementById("pinboardText");

  if (valid) {

    const key =
      [first.id, second.id]
      .sort()
      .join("-");

    if (!solvedConnections.includes(key)) {

      solvedConnections.push(key);

      document.getElementById(
        slotIds[solvedConnections.length - 1]
      ).textContent =
        "Verbindung hergestellt";

      first.element.classList.add("solved-pin");
      second.element.classList.add("solved-pin");

      rewardXP(15);

      if (solvedConnections.length === 3) {

        pinboardSolved = true;

        rewardXP(50);

        text.textContent =
          "Alle Verbindungen korrekt. Neue Spur entdeckt.";

      } else {

        text.textContent =
          "Richtige Verbindung erkannt.";
      }
    }

  } else {

    text.textContent =
      "Sackgasse. Diese Hinweise gehören nicht zusammen.";

    first.element.classList.add("wrong-pin");
    second.element.classList.add("wrong-pin");

    setTimeout(() => {

      first.element.classList.remove("wrong-pin");
      second.element.classList.remove("wrong-pin");

    }, 800);
  }

  setTimeout(() => {

    document.querySelectorAll(".pin-card")
      .forEach(card => {

        if (!card.classList.contains("solved-pin")) {
          card.classList.remove("selected-pin");
        }
      });

  }, 300);

  selectedPins = [];
}

function resetPinboardSelection() {

  selectedPins = [];

  document.getElementById("pinboardText")
    .textContent =
    "Wähle zwei Karten aus, um eine Verbindung zu prüfen.";
}

/* =========================
   DNA LABOR
========================= */

function checkDNA(person) {

  const result =
    document.getElementById("dnaResult");

  if (dnaSolved) {
    return;
  }

  if (person === "marc") {

    dnaSolved = true;

    rewardXP(40);

    result.textContent =
      "DNA-Treffer bestätigt. Probe B stimmt mit der unbekannten Spur überein. +40 XP";

  } else {

    result.textContent =
      "Keine Übereinstimmung festgestellt.";
  }
}

/* =========================
   ZEITSTRAHL
========================= */

const correctTimeline = [
  "entry",
  "watch",
  "glass",
  "escape"
];

let timelineSelection = [];

function selectTimeline(id, element) {

  if (
    timelineSolved ||
    timelineSelection.includes(id)
  ) {
    return;
  }

  timelineSelection.push(id);

  element.classList.add("selected-pin");

  document.getElementById(
    "timelineSlot" + timelineSelection.length
  ).textContent = id;

  if (timelineSelection.length === 4) {

    const correct =
      JSON.stringify(timelineSelection) ===
      JSON.stringify(correctTimeline);

    if (correct) {

      timelineSolved = true;

      rewardXP(50);

      document.getElementById(
        "timelineResult"
      ).textContent =
        "Zeitstrahl korrekt rekonstruiert. +50 XP";

    } else {

      document.getElementById(
        "timelineResult"
      ).textContent =
        "Reihenfolge falsch. Versuche es erneut.";
    }
  }
}

function resetTimeline() {

  timelineSelection = [];

  document.querySelectorAll(".timeline-card")
    .forEach(card => {
      card.classList.remove("selected-pin");
    });

  document.getElementById("timelineSlot1").textContent = "1. offen";
  document.getElementById("timelineSlot2").textContent = "2. offen";
  document.getElementById("timelineSlot3").textContent = "3. offen";
  document.getElementById("timelineSlot4").textContent = "4. offen";

  document.getElementById("timelineResult").textContent =
    "Wähle die Reihenfolge: Eingang → Uhr → Glas → Flucht.";
}

/* =========================
   ABSCHLUSSBERICHT
========================= */

function evaluateFinalReport() {

  document.getElementById("checkCrimeScene").textContent =
    crimeSceneSolved
      ? "Tatorttisch: ERLEDIGT"
      : "Tatorttisch: OFFEN";

  document.getElementById("checkInterrogation").textContent =
    interrogationSolved
      ? "Verhörzimmer: ERLEDIGT"
      : "Verhörzimmer: OFFEN";

  document.getElementById("checkPinboard").textContent =
    pinboardSolved
      ? "Pinnwand: ERLEDIGT"
      : "Pinnwand: OFFEN";

  document.getElementById("checkDNA").textContent =
    dnaSolved
      ? "DNA Labor: ERLEDIGT"
      : "DNA Labor: OFFEN";

  document.getElementById("checkTimeline").textContent =
    timelineSolved
      ? "Zeitstrahl: ERLEDIGT"
      : "Zeitstrahl: OFFEN";

  const allSolved =
    crimeSceneSolved &&
    interrogationSolved &&
    pinboardSolved &&
    dnaSolved &&
    timelineSolved;

  const report =
    document.getElementById("finalReportText");

  if (allSolved) {

    rewardXP(100);

    let solved =
      Number(localStorage.getItem("laborSolved") || 0);

    solved++;

    localStorage.setItem(
      "laborSolved",
      solved
    );

    report.textContent =
      "FALL GELÖST. Der Täter nutzte den Hintereingang, hinterließ die DNA-Spur und floh durch das Fenster. +100 XP Bonus.";

    updateLaborStats();

  } else {

    report.textContent =
      "Mindestens eine Station wurde noch nicht erfolgreich abgeschlossen.";
  }
}

/* =========================
   STATIONEN
========================= */

function openStation(id, button) {

  document.querySelectorAll(".labor-module")
    .forEach(module => {
      module.classList.remove("active-module");
    });

  document.querySelectorAll(".labor-station")
    .forEach(btn => {
      btn.classList.remove("active");
    });

  document.getElementById(id)
    .classList.add("active-module");

  button.classList.add("active");
}

/* =========================
   XP
========================= */

function rewardXP(amount) {

  let xp =
    Number(localStorage.getItem("playerXP") || 0);

  xp += amount;

  localStorage.setItem(
    "playerXP",
    xp
  );

  updateLaborStats();

  if (typeof updatePlayerDisplay === "function") {
    updatePlayerDisplay();
  }
}

function updateLaborStats() {

  document.getElementById("foundClues").textContent =
    foundClues;

  document.getElementById("laborXP").textContent =
    localStorage.getItem("playerXP") || 0;

  document.getElementById("solvedLabCases").textContent =
    localStorage.getItem("laborSolved") || 0;

  const xp =
    Number(localStorage.getItem("playerXP") || 0);

  let rank = "Praktikant";

  if (xp >= 200) rank = "Analyst";
  if (xp >= 500) rank = "Profiler";
  if (xp >= 1000) rank = "Chefanalyst";

  document.getElementById("laborRank").textContent =
    rank;
}

document.addEventListener("DOMContentLoaded", () => {

  updateLaborStats();

  if (typeof updatePlayerDisplay === "function") {
    updatePlayerDisplay();
  }
});