function getComputerChoice() {
    const randomNum = Math.random().toFixed(5);
    let opp;

    if (randomNum <= 0.33333) {
        opp = "rock";
    }
    else if (randomNum <= 0.66666 && randomNum > 0.33333) {
        opp = "paper";
    }
    else {
        opp = "scissors";
    }

    return opp;
}

function getHumanChoice() {
    let hum = prompt("Enter rock, paper, or scissors:");
    return hum.toLowerCase().replaceAll(" ", "");
}

function playRound(humanChoice, computerChoice, humanScore, computerScore) {
    if ((humanChoice == "rock" && computerChoice == "scissors") || (humanChoice == "scissors" && computerChoice == "paper") || (humanChoice == "paper" && computerChoice == "rock")) {
        humanScore += 1;
        console.log("Human wins!\nComputer Choice: " + computerChoice.toUpperCase() +"\nTotal score: \nHuman: " + humanScore + " Computer: " + computerScore)
    }
    else if ((computerChoice == "rock" && humanChoice == "scissors") || (computerChoice == "scissors" && humanChoice == "paper") || (computerChoice == "paper" && humanChoice == "rock")) {
        computerScore += 1;
        console.log("Computer wins!\nComputer Choice: " + computerChoice.toUpperCase() +"\nTotal score: \nHuman: " + humanScore + " Computer: " + computerScore)
    }
    else if (humanChoice === computerChoice) {
        console.log("It's a tie!\nComputer Choice: " + computerChoice.toUpperCase() +"\nTotal score: \nHuman: " + humanScore + " Computer: " + computerScore)
    }
    else {
        console.log("Invalid input.\nComputer Choice: " + computerChoice.toUpperCase() +"\nTotal score: \nHuman: " + humanScore + " Computer: " + computerScore)
    }
    return humanScore, computerScore;
}

function playGame(humanChoice, computerChoice, computerScore, humanScore) {
    while (computerScore < 5 || humanScore < 5) {
        computerChoice = getComputerChoice();
        humanChoice = getHumanChoice();
        playRound(humanChoice, computerChoice, humanScore, computerScore);
        if (computerScore == 5) {
            console.log("Too bad! Computer won. Want to try again?\nScore:\nHuman: " + humanScore + " Computer: " + computerScore);
        }
        else if (humanScore == 5) {
            console.log("Congratulations! Human won. Want to try again?\nScore:\nHuman: " + humanScore + " Computer: " + computerScore);
        }
    }
}

let hum;
let opp;
let humanScore = 0;
let computerScore = 0;

playGame(hum, opp, computerScore, humanScore)