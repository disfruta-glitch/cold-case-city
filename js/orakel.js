const dailyMessages = [
  "Heute spricht die Karte: Lies alte Aussagen zweimal.",
  "Eine Spur wirkt unwichtig, bis sie mit dem richtigen Ort verbunden wird.",
  "Der heutige Fall beginnt nicht am Tatort, sondern bei einer Lüge.",
  "Achte auf Uhrzeiten. Manche Fälle brechen an einer einzigen Minute auf.",
  "Das Orakel flüstert: Der erste Eindruck führt oft in die falsche Richtung."
];

const caseVisions = [
  "Eine verlassene Wohnung. Das Fenster steht offen. Auf dem Tisch liegt ein Schlüssel.",
  "Ein Livestream endet plötzlich. Der Chat läuft weiter, aber niemand antwortet mehr.",
  "Ein Hochzeitsvideo verschwindet. Nur ein einzelner Frame bleibt zurück.",
  "Zimmer 307 wurde nie offiziell gereinigt. Eine Uhr blieb um 03:17 stehen.",
  "Ein alter Hof. Spuren im Schnee führen hinein, aber keine wieder hinaus.",
  "Ein Telefon klingelt dreimal. Danach verschwindet die letzte Zeugin."
];

const profileVisions = [
  "Der Täter ist organisiert, geduldig und kannte den Tatort sehr genau.",
  "Das Profil zeigt Kontrolle, Planung und ein starkes Bedürfnis nach Überlegenheit.",
  "Der Täter wirkt ruhig, aber die Tat selbst spricht von innerem Druck.",
  "Die Person im Schatten beobachtete länger, als die Ermittler zunächst dachten.",
  "Das Verhalten deutet auf jemanden hin, der Nähe zum Opfer hatte."
];

const motiveVisions = [
  "Motiv: Kontrolle.",
  "Motiv: Eifersucht.",
  "Motiv: Rache.",
  "Motiv: Geld.",
  "Motiv: Angst vor Entdeckung.",
  "Motiv: Ein Geheimnis, das nicht ans Licht kommen durfte."
];

const randomCases = [
  {
    title: "Der letzte Livestream",
    text: "Das Orakel öffnet eine digitale Spur.",
    url: "https://spurlosverschwunden.etsy.com/de/listing/4398483248/cold-case-2-der-letzte-livestream-o-true"
  },
  {
    title: "Das verschwundene Hochzeitsvideo",
    text: "Das Orakel sieht ein verlorenes Video.",
    url: "https://spurlosverschwunden.etsy.com/de/listing/4440896204/cold-case-game-3-interaktives-true-crime"
  },
  {
    title: "Zimmer 307",
    text: "Das Orakel zeigt eine geschlossene Hoteltür.",
    url: "https://spurlosverschwunden.etsy.com/de/listing/4457901213/cold-case-detektivspiel-zimmer-307-true"
  },
  {
    title: "Hinterkaifeck Cold Case",
    text: "Das Orakel sieht einen Hof im Dunkeln.",
    url: "https://spurlosverschwunden.etsy.com/de/listing/4479046301/true-crime-spiel-hinterkaifeck-cold-case"
  },
  {
    title: "Mega Cold Case Bundle",
    text: "Das Orakel öffnet das große Archiv.",
    url: "https://spurlosverschwunden.etsy.com/de/listing/4480503850/true-crime-mega-bundle-10-falle-spiele-o"
  }
];

function getRandomItem(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function setOracleLog(text) {
  document.getElementById("oracleLogText").textContent = text;
}

function oracleAnimation(elementId, finalText, logText) {
  const element = document.getElementById(elementId);

  element.textContent = "Das Orakel sieht in die Akten...";
  element.classList.add("oracle-loading");

  setTimeout(function () {
    element.textContent = finalText;
    element.classList.remove("oracle-loading");
    setOracleLog(logText);
  }, 900);
}

function loadDailyOracle() {
  const day = Math.floor(Date.now() / 86400000);
  const message = dailyMessages[day % dailyMessages.length];

  document.getElementById("dailyOracleText").textContent = message;
}

function drawCaseVision() {
  const vision = getRandomItem(caseVisions);

  oracleAnimation(
    "caseVisionText",
    vision,
    "Fall-Orakel: " + vision
  );
}

function drawProfileVision() {
  const vision = getRandomItem(profileVisions);

  oracleAnimation(
    "profileVisionText",
    vision,
    "Täterprofil-Orakel: " + vision
  );
}

function drawMotiveVision() {
  const vision = getRandomItem(motiveVisions);

  oracleAnimation(
    "motiveVisionText",
    vision,
    "Motiv-Orakel: " + vision
  );
}

function drawRandomCase() {
  const selected = getRandomItem(randomCases);

  document.getElementById("randomCaseText").textContent =
    selected.title + " – " + selected.text;

  const button = document.getElementById("randomCaseButton");
  button.href = selected.url;
  button.target = "_blank";
  button.textContent = "Akte öffnen: " + selected.title;

  setOracleLog("Zufallsakte gewählt: " + selected.title);
}

function tryBlackOracle() {
  const solvedCases =
    Number(localStorage.getItem("solvedCases") || 0);

  const blackText =
    document.getElementById("blackOracleText");

  if (solvedCases >= 10) {
    blackText.textContent =
      "Das Schwarze Orakel öffnet sich. Eine Bonusvision wurde freigegeben: Nicht jeder Fall endet dort, wo er beginnt.";
  } else {
    blackText.textContent =
      "Zugriff verweigert. Du brauchst mindestens 10 gelöste Fälle.";
  }

  setOracleLog(blackText.textContent);
}

document.addEventListener("DOMContentLoaded", function () {
  loadDailyOracle();
});