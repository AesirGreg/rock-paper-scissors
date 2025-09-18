// Global variables to keep track of the scores.
var playerScore = 0
var computerScore = 0

// This function determines the computer's choice.
function getComputerChoice() {

    // Returns computer choice based on 0 to <1 (0 - 0.33 "rock", 0.33 - 0.66 "paper" & 0.66 - <1 "scissors") and logs on console
    // A random number is generated and used to determine the computer's choice.
    let randomNumber = Math.random();

    if (randomNumber <= 0.33) {
        console.log("Computer chose Rock!")
        return "rock"
    }

    else if (randomNumber <= 0.66) {
        console.log("Computer chose Paper!")
        return "paper"
    }

    else {
        console.log("Computer chose Scissors!");
        return "scissors"
    }
}

// This function gets the player's choice.
function getPlayerChoice() {

    // Requests players choice and returns as playerChoice
    // A prompt is used to ask the player for their choice.
    let playerChoice = prompt("Rock, Paper, Scissors?");

    // The input is trimmed and converted to lowercase to ensure it's a valid choice regardless of how the player types it.
    playerChoice = playerChoice.trim().toLowerCase();

    // A series of if/else if statements validates the user's input.
    if (playerChoice == "rock") {
        console.log("You chose Rock!",)
        return playerChoice
    }

    else if (playerChoice == "paper") {
        console.log("You chose Paper!")
        return playerChoice
    }

    else if (playerChoice == "scissors") {
        console.log("You chose Scissors!")
        return playerChoice
    }
}

// This function plays a single round of the game.
function playRound() {

    // Checking player choice against computer choice to decide the round
    // The choices for both the player and computer are stored in constants.
    const playerChoice = getPlayerChoice();
    const computerChoice = getComputerChoice();

    // The game's logic is handled with a series of if/else if statements to check for a tie, a win, or a loss.
    if (playerChoice == computerChoice) {
        console.log("It's a tie!")
    }
    
    else if (playerChoice == "rock" && computerChoice == "paper") {
        console.log("Paper beats Rock, you lose!")
        return computerScore++
    }
    
    else if (playerChoice == "rock" && computerChoice == "scissors") {
        console.log("Rock beats Scissors, you win!")
        return playerScore++
    }

    else if (playerChoice == "paper" && computerChoice == "scissors") {
        console.log("Scissors beats Paper, you lose!")
        return computerScore++
    }

    else if (playerChoice == "paper" && computerChoice == "rock") {
        console.log("Paper beats Rock, you win!")
        return playerScore++
    }

    else if (playerChoice == "scissors" && computerChoice == "rock") {
        console.log("Rock beats Scissors, you lose!")
        return computerScore++
    }

    else if (playerChoice == "scissors" && computerChoice == "paper") {
        console.log("Scissors beats Paper, you win!")
        return playerScore++
    }
}

// This function runs the full game.
function playGame() {

    // Repeats playRound 5 times, then displays result & scores as alert & console log.
    // The for loop ensures the playRound function is called 5 times.
    for (let i = 1; i <= 5; i++) {
    console.log("Playing round ", i, "...");

    playRound()
    console.log("Computer ", computerScore, "You ", playerScore)
    }

    // A final if/else if statement checks the scores and displays a final result to the user.
    if (playerScore > computerScore) {
        alert("You won! " + playerScore + " rounds to " + computerScore)
        console.log("You won! " + playerScore + " rounds to " + computerScore)
    }

    else if (playerScore < computerScore) {
        alert("You lost! " + playerScore + " rounds to " + computerScore)
        console.log("You lost! " + playerScore + " rounds to " + computerScore)
    }

    else if (playerScore === computerScore) {
        alert("You draw! " + playerScore + " rounds a piece ")
        console.log("You draw! " + playerScore + " rounds a piece ")
    }

}

// Game begins onload
// The playGame function is called automatically when the script loads, starting the game.
playGame();