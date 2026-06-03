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

    if (selectedSuspect !== "weber") {
        resultBox.innerHTML = "❌ Falsche Entscheidung. Überprüfe die Hinweise erneut.";
        resultBox.style.color = "#ff4d4d";
        return;
    }

    const currentXP = Number(localStorage.getItem("playerXP") || 0);
    const currentSolved = Number(localStorage.getItem("solvedCases") || 0);
    const alreadySolved = localStorage.getItem("case03Solved") === "true";

    if (!alreadySolved) {
        localStorage.setItem("playerXP", String(currentXP + 250));
        localStorage.setItem("solvedCases", String(currentSolved + 1));
        localStorage.setItem("case03Solved", "true");
    }

    suspects.forEach(item => item.disabled = true);
    solveButton.disabled = true;

    let seconds = 5;

    function showCountdown() {
        resultBox.innerHTML = `
            ✅ Fall gelöst! Hans Weber war verantwortlich.<br>
            ${alreadySolved ? "Diesen Fall hast du bereits abgeschlossen." : "Du erhältst 250 XP."}<br><br>
            Du wirst in <strong>${seconds}</strong> Sekunden zurück zum Aktenschrank gebracht.
        `;
        resultBox.style.color = "#4CAF50";
    }

    showCountdown();

    const countdown = setInterval(() => {
        seconds--;
        showCountdown();

        if (seconds <= 0) {
            clearInterval(countdown);
            window.location.href = "../../deutschland.html";
        }
    }, 1000);
});