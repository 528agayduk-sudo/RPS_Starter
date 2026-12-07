// Get username to use in site 
let playerName = prompt("What is your name?");

if (playerName === "" || playerName === null) {
    playerName = "Player";
}

document.getElementById("greeting").textContent = "Welcome, " + playerName + "!";
document.getElementById("playerLabel").textContent = playerName;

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
    computerChoice = "Rock";
} else if (randomNumber === 1) {
    computerChoice = "Paper";
} else {
   computerChoice = "Scissors";
}
console.log("Computers Choice: " + computerChoice);

//Show choices as images on screen
document.getElementById("playerImg").src = "images/" + playerChoice + ".svg"
document.getElementById("computerImg").src = "images/" + computerChoice + ".svg"
}
