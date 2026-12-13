// Global variables
let signs = ["rock", "paper", "scissors"]
let humanScore = 0;
let computerScore = 0;


// UI Components
let result_text = document.getElementById("result");
let humanTxt = document.getElementById("human");
let comuterTxt = document.getElementById("computer");

let rock = document.getElementById("rock");
rock.addEventListener("click", handleButton);
let paper = document.getElementById("paper");
paper.addEventListener("click", handleButton);
let scissors = document.getElementById("scissors");
scissors.addEventListener("click", handleButton);


// Functions
function getComputerChoice(){
    let choiceIndex = Math.floor(Math.random()*3);
    return signs[choiceIndex];
}

function playRound(humanChoice, computerChoice){
    if (humanChoice === computerChoice){
        result_text.textContent = "It's a tie!\n";
    }
    else if ((humanChoice===signs[0] && computerChoice===signs[2]) || 
             (humanChoice===signs[1] && computerChoice===signs[0]) || 
             (humanChoice===signs[2] && computerChoice===signs[1])){
        result_text.textContent = `You win! ${humanChoice} beats ${computerChoice}\n`;
        humanScore += 1;
        humanTxt.textContent = `Human: ${humanScore}`;
    }
    else if ((humanChoice===signs[2] && computerChoice===signs[0]) || 
             (humanChoice===signs[0] && computerChoice===signs[1]) || 
             (humanChoice===signs[1] && computerChoice===signs[2])){
        result_text.textContent = `You lose! ${computerChoice} beats ${humanChoice}\n`;
        computerScore += 1;
        comuterTxt.textContent = `Computer: ${computerScore}`;
    }
    if (humanScore >= 5){
        result_text.textContent = "You win!";
        createRestartButton();
    }
    else if(computerScore >= 5){
        result_text.textContent = "You lose!";
        createRestartButton();
    }
}

function handleButton(e){
    let humanChoice = e.target.id;
    result_text.textContent = `You pressed ${humanChoice}\n`;
    playRound(humanChoice, getComputerChoice());
}

function createRestartButton(){
    let restart = document.createElement("button");
    restart.textContent = "Restart";
    restart.addEventListener("click", restartGame);
    result_text.appendChild(restart);
    rock.disabled = true;
    paper.disabled = true;
    scissors.disabled = true;
}

function restartGame(e){
    humanScore = 0;
    humanTxt.textContent = "Human: 0"
    computerScore = 0;
    comuterTxt.textContent = "Computer: 0"
    result_text.textContent = "";
    rock.disabled = false;
    paper.disabled = false;
    scissors.disabled = false;
    e.target.remove();
}
