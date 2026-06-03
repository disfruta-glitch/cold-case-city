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

    if (selectedSuspect !== "elliot") {

        resultBox.innerHTML =
        "❌ Falsche Entscheidung. Überprüfe die Hinweise erneut.";

        resultBox.style.color = "#ff4d4d";

        return;
    }

    const currentXP =
        Number(localStorage.getItem("playerXP") || 0);

    const currentSolved =
        Number(localStorage.getItem("solvedCases") || 0);

    const alreadySolved =
        localStorage.getItem("case05Solved") === "true";

    if (!alreadySolved) {

        localStorage.setItem(
            "playerXP",
            String(currentXP + 200)
        );

        localStorage.setItem(
            "solvedCases",
            String(currentSolved + 1)
        );

        localStorage.setItem(
            "case05Solved",
            "true"
        );

    }

    suspects.forEach(item => item.disabled = true);

    solveButton.disabled = true;

    let seconds = 5;

    function showCountdown() {

        resultBox.innerHTML = `
            ✅ Fall gelöst! Elliot Crane war der Schatten von Lakewood.<br>
            ${alreadySolved ? "Diesen Fall hast du bereits abgeschlossen." : "Du erhältst 200 XP."}<br><br>
            Du wirst in <strong>${seconds}</strong> Sekunden zurück zu den internationalen Akten gebracht.
        `;

        resultBox.style.color = "#4CAF50";
    }

    showCountdown();

    const countdown = setInterval(() => {

        seconds--;

        showCountdown();

        if (seconds <= 0) {

            clearInterval(countdown);

            window.location.href =
                "../../international.html";
        }

    }, 1000);

});