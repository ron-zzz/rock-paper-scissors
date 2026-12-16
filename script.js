function getComputerChoice() {
    const randomNum = Math.random().toFixed(1);
    let opp;

    if (randomNum <= 0.33) {
        opp = "rock";
    }
    else if (randomNum <= 0.66 && randomNum > 0.33) {
        opp = "paper";
    }
    else {
        opp = "scissors";
    }

    return opp;
}

function getHumanChoice() {
    let hum = prompt();
    return hum.toLowerCase().replaceAll(" ", "");
}

let opp = getComputerChoice();
let hum = getHumanChoice();


console.log(opp);
console.log(hum);