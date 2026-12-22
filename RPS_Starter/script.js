let playerName = "Player";
let startingLives = 3;
let playerLives = startingLives;
let computerLives = startingLives;
let seriesOver = false;
let fighterResetTimeout;
let endScreenTimeout;

document.getElementById("worldStart").addEventListener("change", function () {
    if (!this.checked) {
        return;
    }

    playerName = document.getElementById("username").value.trim() || "Player";
    startingLives = Number(document.querySelector('input[name="startingLives"]:checked').value);
    document.getElementById("greeting").textContent = "Welcome, " + playerName + "!";
    document.getElementById("playerLabel").textContent = playerName;
    resetSeries();
});

document.getElementById("resetBtn").addEventListener("click", resetSeries);

const tutorialDialog = document.getElementById("tutorialDialog");

document.getElementById("tutorialButton").addEventListener("click", function () {
    tutorialDialog.showModal();
});

document.getElementById("tutorialClose").addEventListener("click", function () {
    tutorialDialog.close();
});

function updateHealthDisplay(elementId, lives) {
    const healthDisplay = document.getElementById(elementId);
    const hearts = healthDisplay.querySelectorAll(".health-heart");

    hearts.forEach(function (heart, index) {
        const isStartingLife = index < startingLives;
        heart.hidden = !isStartingLife;
        heart.classList.toggle("is-lost", isStartingLife && index >= lives);
    });

    const lifeLabel = lives === 1 ? "life" : "lives";
    healthDisplay.setAttribute("aria-label", lives + " " + lifeLabel + " remaining");
}

function resetSeries() {
    clearTimeout(fighterResetTimeout);
    clearTimeout(endScreenTimeout);
    playerLives = startingLives;
    computerLives = startingLives;
    seriesOver = false;

    document.getElementById("roundResult").textContent = "Choose your weapon!";
    document.getElementById("playerImg").src = "images/StandingPosition.svg";
    document.getElementById("computerImg").src = "images/StandingPosition.svg";
    document.getElementById("winBanner").classList.add("d-none");
    document.querySelectorAll(".btn-choice").forEach(function (button) {
        button.disabled = false;
    });

    updateHealthDisplay("playerHealthImage", playerLives);
    updateHealthDisplay("computerHealthImage", computerLives);
}

function finishSeries() {
    seriesOver = true;
    const winner = playerLives > 0 ? playerName : "CPU";
    document.getElementById("winMessage").textContent = winner + " wins the series!";
    clearTimeout(endScreenTimeout);
    endScreenTimeout = setTimeout(function () {
        document.getElementById("winBanner").classList.remove("d-none");
    }, 500);
    document.querySelectorAll(".btn-choice").forEach(function (button) {
        button.disabled = true;
    });
}

function flashDamage() {
    document.body.classList.remove("damage-flash");
    void document.body.offsetWidth;
    document.body.classList.add("damage-flash");
}

function playRound(playerChoice) {
    if (seriesOver) {
        return;
    }

    console.log("Player picked: " + playerChoice);

// Get computers Choice 
let randomNumber = Math.floor(Math.random() * 3);
let computerChoice;

if (randomNumber === 0) {
    computerChoice = "Sword";
} else if (randomNumber === 1) {
    computerChoice = "Shield";
} else {
   computerChoice = "Axe";
}
console.log("Computers Choice: " + computerChoice);

// Get winner
let result;

if (playerChoice === computerChoice) {
    result = "It's a tie!";
} else if (playerChoice === "Sword" && computerChoice === "Axe") {
    computerLives -= 1;
    result = "You win!";
} else if (playerChoice === "Shield" && computerChoice === "Sword") {
    computerLives -= 1;
    result = "You win!";
} else if (playerChoice === "Axe" && computerChoice === "Shield") {
    computerLives -= 1;
    result = "You win!";
} else {
    playerLives -= 1;
    flashDamage();
    result = "Computer wins!";
}

document.getElementById("roundResult").textContent = result;
updateHealthDisplay("playerHealthImage", playerLives);
updateHealthDisplay("computerHealthImage", computerLives);

//Show choices as images on screen
document.getElementById("playerImg").src = "images/" + playerChoice + ".svg";
document.getElementById("computerImg").src = "images/" + computerChoice + ".svg";

clearTimeout(fighterResetTimeout);
fighterResetTimeout = setTimeout(function () {
    document.getElementById("playerImg").src = "images/StandingPosition.svg";
    document.getElementById("computerImg").src = "images/StandingPosition.svg";
}, 1000);

if (playerLives === 0 || computerLives === 0) {
    finishSeries();
}
}
