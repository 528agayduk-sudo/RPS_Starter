let playerName = "Player";

document.getElementById("worldStart").addEventListener("change", function () {
    if (!this.checked) {
        return;
    }

    playerName = document.getElementById("username").value.trim() || "Player";
    document.getElementById("greeting").textContent = "Welcome, " + playerName + "!";
    document.getElementById("playerLabel").textContent = playerName;
});

//Set scoring variables
let playerWins = 0;
let computerWins = 0;

// Fuction that plays the game
function playRound(playerChoice) {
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
    playerWins += 1;
    result = "You win!";
} else if (playerChoice === "Shield" && computerChoice === "Sword") {
    playerWins += 1;
    result = "You win!";
} else if (playerChoice === "Axe" && computerChoice === "Shield") {
    playerWins += 1;
    result = "You win!";
} else {
    computerWins += 1;
    result = "Computer wins!";
}

document.getElementById("playerScore").textContent = playerWins;
document.getElementById("computerScore").textContent = computerWins;
document.getElementById("roundResult").textContent = result;

//Show choices as images on screen
document.getElementById("playerImg").src = "images/" + playerChoice + ".svg"
document.getElementById("computerImg").src = "images/" + computerChoice + ".svg"
}
