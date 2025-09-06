// --- Rock Paper Scissors Program --- //

const choices = ["rock", "paper", "scissors"];
const playerDisplay = document.getElementById("playerDisplay");
const computerDisplay = document.getElementById("computerDisplay");
const resultDisplay = document.getElementById("resultDisplay");
const playerScoreDisplay = document.getElementById("playerScoreDisplay");
const computerScoreDisplay = document.getElementById("computerScoreDisplay");

const ratio = document.createElement("h1");
document.body.append(ratio);

let compWins = 0;
let playerWins = 0;

function playGame(playerChoice){
    const computerChoice = choices[Math.floor(Math.random() * 3)];
    let result = "";

    if(playerChoice === computerChoice){
        result = "TIE";
    }
    else{
        switch(playerChoice){
            case "rock":
                result = (computerChoice === "scissors") ? "YOU WIN" : "YOU LOSE";
                break;
            case "paper":
                result = (computerChoice === "rock") ? "YOU WIN" : "YOU LOSE";
                break;
            case "scissors":
                result = (computerChoice === "paper") ? "YOU WIN" : "YOU LOSE";
                break;
        }
    }
    
    resultDisplay.classList.remove("greenText", "redText"); // resets color

    if(result === "YOU WIN"){
        playerWins++;
        resultDisplay.classList.add("greenText");
    }
    else if(result === "YOU LOSE"){
        compWins++;
        resultDisplay.classList.add("redText")
    }
    else{
        // do nothing if Tie
    }

    playerScoreDisplay.textContent = playerWins;
    computerScoreDisplay.textContent = compWins;

    totalWins = playerWins + compWins;
    winRatio = ((playerWins/totalWins)*100).toFixed(2)
    console.log(compWins);
    console.log(playerWins);

    playerDisplay.textContent = `PLAYER: ${playerChoice}`;
    computerDisplay.textContent = `COMPUTER: ${computerChoice}`
    resultDisplay.textContent = result;

    if(totalWins > 0){
    ratio.innerHTML = `
    <div style="text-align: center;>
        <div class="h1">Win Ratio: ${winRatio}%</div>
        <div class="ratioNote">
            (This will eventually converge toward 50%, according to the Law of Large Numbers.)
        </div>
    </div>`;
    }
}
