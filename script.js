// Global variables
let signs = ["rock", "paper", "scissors"]
let humanScore = 0;
let computerScore = 0;


// UI Components
let rock = document.getElementById("rock");
rock.addEventListener("click", handleButton);
let paper = document.getElementById("paper");
paper.addEventListener("click", handleButton);
let scissors = document.getElementById("scissors");
scissors.addEventListener("click", handleButton);

let result_text = document.getElementById("result");


// Functions
function getComputerChoice(){
    let choiceIndex = Math.floor(Math.random()*3);
    return signs[choiceIndex];
}

function getHumanChoice() {
    let choice = prompt("Choose you weapon");
    choice = choice.toLowerCase();
    if (signs.indexOf(choice) === -1){
        choice = getHumanChoice();
    }
    return choice;
}

function playRound(humanChoice, computerChoice){
    console.log("playRound executed")
    if (humanChoice === computerChoice){
        result_text.textContent += "It's a tie!\n";
    }
    else if ((humanChoice===signs[0] && computerChoice===signs[2]) || 
             (humanChoice===signs[1] && computerChoice===signs[0]) || 
             (humanChoice===signs[2] && computerChoice===signs[1])){
        result_text.textContent += `You win! ${humanChoice} beats ${computerChoice}\n`;
        humanScore += 1;
    }
    else if ((humanChoice===signs[2] && computerChoice===signs[0]) || 
             (humanChoice===signs[0] && computerChoice===signs[1]) || 
             (humanChoice===signs[1] && computerChoice===signs[2])){
        result_text.textContent += `You lose! ${computerChoice} beats ${humanChoice}\n`;
        computerScore += 1;
    }
}

function playGame(){
    //for(let round=0; round<5; round++){
    playRound(getHumanChoice(), getComputerChoice());
    //}

    if (humanScore > computerScore){
        alert("You win!");
    }
    else if (humanScore < computerScore){
        alert("You lose!")
    }
}






function handleButton(e){
    let humanChoice = e.targent.id;
    result_text.textContent += `You pressed ${humanChoice}`;
    playRound(humanChoice, getComputerChoice());
}


//playGame();