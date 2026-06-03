let selectedSuspect = null;

const suspects = document.querySelectorAll(".suspect");
const solveButton = document.getElementById("solveCaseBtn");
const resultBox = document.getElementById("caseResult");

suspects.forEach(button => {
    button.addEventListener("click", () => {
        suspects.forEach(item => item.classList.remove("selected"));

        button.classList.add("selected");
        selectedSuspect = button.dataset.suspect;
        solveButton.disabled = false;
    });
});

solveButton.addEventListener("click", () => {
    if (!selectedSuspect) return;

    if (selectedSuspect !== "leon") {
        resultBox.innerHTML = "❌ Falsche Entscheidung. Überprüfe die Hinweise erneut.";
        resultBox.style.color = "#ff4d4d";
        return;
    }

    const currentXP = Number(localStorage.getItem("playerXP") || 0);
    const currentSolved = Number(localStorage.getItem("solvedCases") || 0);
    const alreadySolved = localStorage.getItem("case02Solved") === "true";

    if (!alreadySolved) {
        localStorage.setItem("playerXP", String(currentXP + 150));
        localStorage.setItem("solvedCases", String(currentSolved + 1));
        localStorage.setItem("case02Solved", "true");
    }

    suspects.forEach(item => item.disabled = true);
    solveButton.disabled = true;

    let seconds = 5;

    function showCountdown() {
        resultBox.innerHTML = `
            ✅ Fall gelöst! Leon Mertens war verantwortlich.<br>
            ${alreadySolved ? "Diesen Fall hast du bereits abgeschlossen." : "Du erhältst 150 XP."}<br><br>
            Du wirst in <strong>${seconds}</strong> Sekunden zurück nach Cold Case City gebracht.
        `;
        resultBox.style.color = "#4CAF50";
    }

    showCountdown();

    const countdown = setInterval(() => {
        seconds--;
        showCountdown();

        if (seconds <= 0) {
            clearInterval(countdown);
            window.location.href = "../../index.html";
        }
    }, 1000);
});