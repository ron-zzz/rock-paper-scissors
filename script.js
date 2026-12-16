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
}

let opp = getComputerChoice();
let hum = getHumanChoice();
let humanScore = 0;
let computerScore = 0;

playRound(hum, opp, humanScore, computerScore);