let selectedSuspect = null;

const suspects = document.querySelectorAll(".suspect");
const solveButton = document.getElementById("solveCaseBtn");
const resultBox = document.getElementById("caseResult");

suspects.forEach(button => {
    button.addEventListener("click", () => {

        suspects.forEach(item => {
            item.classList.remove("selected");
        });

        button.classList.add("selected");
        selectedSuspect = button.dataset.suspect;

        solveButton.disabled = false;

    });
});

solveButton.addEventListener("click", () => {

    if (!selectedSuspect) return;

    /* RICHTIGE LÖSUNG = ANTWORT 2 */

    if (selectedSuspect !== "unknown") {

        resultBox.innerHTML =
        "❌ Diese Theorie wird durch die offizielle Aktenlage nicht ausreichend gestützt.";

        resultBox.style.color = "#ff4d4d";

        return;
    }

    const currentXP =
        Number(localStorage.getItem("playerXP") || 0);

    const currentSolved =
        Number(localStorage.getItem("solvedCases") || 0);

    const alreadySolved =
        localStorage.getItem("case18Solved") === "true";

    if (!alreadySolved) {

        localStorage.setItem(
            "playerXP",
            String(currentXP + 600)
        );

        localStorage.setItem(
            "solvedCases",
            String(currentSolved + 1)
        );

        localStorage.setItem(
            "case18Solved",
            "true"
        );

    }

    suspects.forEach(item => {
        item.disabled = true;
    });

    solveButton.disabled = true;

    let seconds = 5;

    function showCountdown() {

        resultBox.innerHTML = `
            ✅ Bonusfall gelöst!<br>
            Bis heute konnte kein Verdächtiger zweifelsfrei als Zodiac Killer identifiziert werden.<br>
            ${alreadySolved ? "Diesen Bonusfall hast du bereits abgeschlossen." : "Du erhältst 600 XP."}<br><br>
            Du wirst in <strong>${seconds}</strong> Sekunden zurück zu den Bonusfällen gebracht.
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
                "../../bonusfaelle.html";
        }

    }, 1000);

});