let signs = ["rock", "paper", "scissors"]

function getComputerChoice(){
    let choiceIndex = Math.floor(Math.random()*3);
    return signs[choiceIndex];
}

console.log(getComputerChoice())