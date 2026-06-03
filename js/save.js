function getPlayerData() {
    return {
        xp: Number(localStorage.getItem("playerXP") || 0),
        solvedCases: Number(localStorage.getItem("solvedCases") || 0)
    };
}

function getPlayerLevel(xp) {
    if (xp >= 1200) return 6;
    if (xp >= 900) return 5;
    if (xp >= 600) return 4;
    if (xp >= 300) return 3;
    if (xp >= 100) return 2;
    return 1;
}

function getPlayerRank(xp) {
    if (xp >= 1200) return "Cold-Case-Legende";
    if (xp >= 900) return "Chefinspektor";
    if (xp >= 600) return "Hauptkommissar";
    if (xp >= 300) return "Kommissar";
    if (xp >= 100) return "Jungermittler";
    return "Anwärter";
}

function updatePlayerDisplay() {
    const data = getPlayerData();

    const level = getPlayerLevel(data.xp);
    const rank = getPlayerRank(data.xp);

    const rankElement = document.getElementById("playerRank");
    const levelElement = document.getElementById("playerLevel");
    const xpElement = document.getElementById("playerXP");
    const solvedElement = document.getElementById("solvedCases");

    if (rankElement) {
        rankElement.textContent = rank;
    }

    if (levelElement) {
        levelElement.textContent = level;
    }

    if (xpElement) {
        xpElement.textContent = data.xp;
    }

    if (solvedElement) {
        solvedElement.textContent = data.solvedCases;
    }
}

function resetPlayerProgress() {
    localStorage.clear();
    updatePlayerDisplay();
}

document.addEventListener("DOMContentLoaded", function () {
    updatePlayerDisplay();
});