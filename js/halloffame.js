const xp = Number(localStorage.getItem("playerXP") || 0);
const solvedCases = Number(localStorage.getItem("solvedCases") || 0);

const fameXP = document.getElementById("fameXP");
const fameSolved = document.getElementById("fameSolved");
const fameLevel = document.getElementById("fameLevel");
const rankTitle = document.getElementById("rankTitle");
const nextRankText = document.getElementById("nextRankText");
const rankProgress = document.getElementById("rankProgress");

function getLevel(xp) {
    if (xp >= 1200) return 6;
    if (xp >= 900) return 5;
    if (xp >= 600) return 4;
    if (xp >= 300) return 3;
    if (xp >= 100) return 2;
    return 1;
}

function getRank(xp) {
    if (xp >= 1200) return "Cold-Case-Legende";
    if (xp >= 900) return "Chefinspektor";
    if (xp >= 600) return "Hauptkommissar";
    if (xp >= 300) return "Kommissar";
    if (xp >= 100) return "Jungermittler";
    return "Anwärter";
}

function getNextRankXP(xp) {
    if (xp < 100) return 100;
    if (xp < 300) return 300;
    if (xp < 600) return 600;
    if (xp < 900) return 900;
    if (xp < 1200) return 1200;
    return 1200;
}

function updateHallOfFame() {
    const level = getLevel(xp);
    const rank = getRank(xp);
    const nextXP = getNextRankXP(xp);

    fameXP.textContent = xp;
    fameSolved.textContent = solvedCases;
    fameLevel.textContent = level;
    rankTitle.textContent = rank;

    if (xp >= 1200) {
        nextRankText.textContent = "Du hast den höchsten Rang erreicht.";
        rankProgress.style.width = "100%";
    } else {
        nextRankText.textContent = `Noch ${nextXP - xp} XP bis zum nächsten Rang.`;
        rankProgress.style.width = `${Math.min((xp / nextXP) * 100, 100)}%`;
    }

    unlockAchievement("achFirstCase", solvedCases >= 1);
    unlockAchievement("achThreeCases", solvedCases >= 3);
    unlockAchievement("achSixCases", solvedCases >= 6);
    unlockAchievement("achNineCases", solvedCases >= 9);
    unlockAchievement("ach1000XP", xp >= 1000);
}

function unlockAchievement(id, condition) {
    const achievement = document.getElementById(id);

    if (condition) {
        achievement.classList.add("unlocked");
    }
}

updateHallOfFame();