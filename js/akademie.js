const academyExams = [
  "exam1",
  "exam2",
  "exam3",
  "exam4",
  "exam5",
  "exam6"
];

function getAcademyProgress() {
  return JSON.parse(
    localStorage.getItem("academyProgress") || "{}"
  );
}

function saveAcademyProgress(progress) {
  localStorage.setItem(
    "academyProgress",
    JSON.stringify(progress)
  );
}

function openAcademyExam(id, button) {

  document
    .querySelectorAll(".academy-exam")
    .forEach(exam => {
      exam.classList.remove("active-exam");
    });

  document
    .querySelectorAll(".academy-level")
    .forEach(level => {
      level.classList.remove("active");
    });

  document
    .getElementById(id)
    .classList.add("active-exam");

  button.classList.add("active");
}

function rewardAcademyXP(amount) {

  let academyXP =
    Number(
      localStorage.getItem("academyXP") || 0
    );

  academyXP += amount;

  localStorage.setItem(
    "academyXP",
    academyXP
  );

  let playerXP =
    Number(
      localStorage.getItem("playerXP") || 0
    );

  playerXP += amount;

  localStorage.setItem(
    "playerXP",
    playerXP
  );

  if (
    typeof updatePlayerDisplay ===
    "function"
  ) {
    updatePlayerDisplay();
  }
}

function answerExam(examId, correct) {

  const result =
    document.getElementById(
      examId + "Result"
    );

  if (!correct) {

    result.textContent =
      "Nicht bestanden. Prüfe die Frage erneut.";

    result.classList.remove("correct");
    result.classList.add("wrong");

    return;
  }

  const progress =
    getAcademyProgress();

  if (progress[examId]) {

    result.textContent =
      "Prüfung bereits bestanden.";

    result.classList.add("correct");

    return;
  }

  progress[examId] = true;

  saveAcademyProgress(progress);

  rewardAcademyXP(50);

  result.textContent =
    "Bestanden. +50 XP erhalten.";

  result.classList.remove("wrong");
  result.classList.add("correct");

  updateAcademyDisplay();
}

function getAcademyRank(passed) {

  if (passed >= 6) return "Chefinspektor";
  if (passed >= 5) return "Cold Case Ermittler";
  if (passed >= 4) return "Profiler";
  if (passed >= 3) return "Verhörspezialist";
  if (passed >= 2) return "Spurensicherer";
  if (passed >= 1) return "Ermittleranwärter";

  return "Anwärter";
}

function updateAcademyDisplay() {

  const progress =
    getAcademyProgress();

  const passed =
    academyExams.filter(
      exam => progress[exam]
    ).length;

  const academyXP =
    Number(
      localStorage.getItem("academyXP") || 0
    );

  const rank =
    getAcademyRank(passed);

  document.getElementById(
    "academyPassed"
  ).textContent =
    passed + "/6";

  document.getElementById(
    "academyXP"
  ).textContent =
    academyXP;

  document.getElementById(
    "academyCertificates"
  ).textContent =
    passed;

  document.getElementById(
    "academyRank"
  ).textContent =
    rank;

  document.getElementById(
    "academyIdRankPreview"
  ).textContent =
    rank;

  academyExams.forEach(exam => {

    const badge =
      document.getElementById(
        "badge-" + exam
      );

    if (
      badge &&
      progress[exam]
    ) {
      badge.classList.add(
        "unlocked-badge"
      );
    }
  });

  if (passed >= 6) {

    document.getElementById(
      "certificateTitle"
    ).textContent =
      "Chefinspektor Zertifikat";

    document.getElementById(
      "certificateText"
    ).textContent =
      "Du hast alle Prüfungen der Akademie bestanden.";

  }
}

function updateAcademyId() {

  const input =
    document.getElementById(
      "academyNameInput"
    );

  const name =
    input.value.trim();

  if (!name) return;

  localStorage.setItem(
    "academyName",
    name
  );

  document.getElementById(
    "academyIdNamePreview"
  ).textContent =
    name.toUpperCase();
}

function loadAcademyName() {

  const saved =
    localStorage.getItem(
      "academyName"
    );

  if (!saved) return;

  document.getElementById(
    "academyNameInput"
  ).value =
    saved;

  document.getElementById(
    "academyIdNamePreview"
  ).textContent =
    saved.toUpperCase();
}

/* HTML AUSWEIS DOWNLOAD */

function downloadAcademyId() {

  alert(
    "HTML-Ausweis Version aktiv. Screenshot-Funktion folgt im nächsten Ausbau."
  );
}

document.addEventListener(
  "DOMContentLoaded",
  function () {

    loadAcademyName();

    updateAcademyDisplay();

    if (
      typeof updatePlayerDisplay ===
      "function"
    ) {
      updatePlayerDisplay();
    }
  }
);