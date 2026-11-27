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
    if (humanChoice === computerChoice){
        console.log("It's a tie!")
    }
    else if ((humanChoice===signs[0] && computerChoice===signs[2]) || 
             (humanChoice===signs[1] && computerChoice===signs[0]) || 
             (humanChoice===signs[2] && computerChoice===signs[1])){
        console.log(`You win! ${humanChoice} beats ${computerChoice}`)
        humanScore += 1;
    }
    else if ((humanChoice===signs[2] && computerChoice===signs[0]) || 
             (humanChoice===signs[0] && computerChoice===signs[1]) || 
             (humanChoice===signs[1] && computerChoice===signs[2])){
        console.log(`You lose! ${computerChoice} beats ${humanChoice}`)
        computerScore += 1;
    }
}

function playGame(){
    let signs = ["rock", "paper", "scissors"]
    let humanScore = 0;
    let computerScore = 0;

    for(let round=0; round<5; round++){
        console.log(round)
        playRound(getHumanChoice(), getComputerChoice());
    }

    if (humanScore > computerScore){
        alert("You win!");
    }
    else if (humanScore < computerScore){
        alert("You lose!")
    }
}

playGame();

//console.log(getComputerChoice())
//console.log(getHumanChoice())
//console.log(playRound(getHumanChoice(), getComputerChoice()))