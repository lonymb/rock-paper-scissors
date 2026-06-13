function getComputerChoice() {
    let guessNumber = Math.random();

    if (guessNumber <= 0.33) return "rock";
    if (guessNumber <= 0.66) return "scissors";
    else return "paper";
}


function getHumanChoice() {
    return prompt("Rock, Paper, or Scissors").toLowerCase();
}


// Score tracker
let humanScore = 0;
let computerScore = 0;


// Round
function playRound(humanChoice, computerChoice) {

    const human = humanChoice;
    const computer = computerChoice;

    if (human === computer) {
        console.log("It's a tie");
        return;
    }

    if (
        (human === "rock" && computer === "scissors") ||
        (human === "paper" && computer === "rock") ||
        (human === "scissors" && computer === "paper")
    ) {
        humanScore++;
        console.log("You win! Yay");
    } else {
        computerScore++;
        console.log("You lose");
    }
}


// Game loop
function playGame() {

    while (humanScore < 3 && computerScore < 3) {

        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();

        playRound(humanSelection, computerSelection);

        console.log(`Score: You ${humanScore} | Computer ${computerScore}`);
    }

    if (humanScore === 3) {
        console.log("Yay - You win the game!");
    } else {
        console.log("Boo - You lose, better luck next time!");
    }
}


// Start the game
playGame();