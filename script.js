let signs = ["rock", "paper", "scissors"]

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

//console.log(getComputerChoice())
console.log(getHumanChoice())