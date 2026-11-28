// Game state variables
let gameStarted = false;
let wins = 0;
let losses = 0;
let draws = 0;
let roundCount = 0;
let results = [];
const choices = ["rock", "paper", "scissors"];

// Starts the game after validating the player's name
function startGame() {
  const nameInput = document.getElementById("playerName").value.trim();

  if (nameInput === "") {
    alert("Please enter your name.");
    return;
  }

  gameStarted = true;
  document.getElementById("welcomeMsg").innerHTML = `Welcome, ${nameInput}!`;
  document.getElementById("startTime").innerHTML = `Started on: ${new Date().toString()}`;
  document.getElementById("result").style.color = "#1e293b";
  document.getElementById("result").innerHTML = "Make your choice: Rock, Paper, or Scissors.";
}

// Returns a random choice from ["rock", "paper", "scissors"]
function getComputerChoice() {
  const randomIndex = Math.floor(Math.random() * 3);
  return choices[randomIndex];
}

// Plays a single round and updates UI, score, and history table
function playRound(playerChoice) {
  if (!gameStarted) {
    alert("Click Start Game first.");
    return;
  }

  const computerChoice = getComputerChoice();
  roundCount++;

  // Update both player and computer images
  document.getElementById("playerImg").src = `${playerChoice}.png`;
  document.getElementById("playerImg").alt = playerChoice;
  document.getElementById("playerImg").style.opacity = "1";

  document.getElementById("computerImg").src = `${computerChoice}.png`;
  document.getElementById("computerImg").alt = computerChoice;
  document.getElementById("computerImg").style.opacity = "1";

  // Decide outcome using if...else
  let outcome = "";
  let color = "";

  if (playerChoice === computerChoice) {
    outcome = "Draw";
    color = "grey";
    draws++;
    document.getElementById("draws").innerHTML = draws;
  } else if (
    (playerChoice === "rock" && computerChoice === "scissors") ||
    (playerChoice === "scissors" && computerChoice === "paper") ||
    (playerChoice === "paper" && computerChoice === "rock")
  ) {
    outcome = "Win";
    color = "green";
    wins++;
    document.getElementById("wins").innerHTML = wins;
  } else {
    outcome = "Lose";
    color = "red";
    losses++;
    document.getElementById("losses").innerHTML = losses;
  }

  // Announce result in colour
  const resultEl = document.getElementById("result");
  resultEl.innerHTML = `Round ${roundCount}: You chose ${playerChoice}, Computer chose ${computerChoice} — ${outcome}!`;
  resultEl.style.color = color;

  // Store result and append row to history table
  results.push(outcome);
  document.getElementById("historyBody").innerHTML += `
    <tr>
      <td>${roundCount}</td>
      <td>${playerChoice}</td>
      <td>${computerChoice}</td>
      <td style="color: ${color}; font-weight: bold;">${outcome}</td>
    </tr>
  `;
}

// Calculates total rounds and rounded win percentage using a for loop
function showSummary() {
  if (results.length === 0) {
    document.getElementById("summaryText").innerHTML = "No rounds played yet.";
    return;
  }

  let winCount = 0;
  for (let i = 0; i < results.length; i++) {
    if (results[i] === "Win") {
      winCount++;
    }
  }

  const percentage = Math.round((winCount / results.length) * 100);
  document.getElementById("summaryText").innerHTML =
    `You played ${results.length} rounds and won ${percentage}%.`;
}

// Resets scores, results array, history table, and result message
function resetGame() {
  wins = 0;
  losses = 0;
  draws = 0;
  roundCount = 0;
  results = [];

  document.getElementById("wins").innerHTML = "0";
  document.getElementById("losses").innerHTML = "0";
  document.getElementById("draws").innerHTML = "0";
  document.getElementById("historyBody").innerHTML = "";
  document.getElementById("result").style.color = "#1e293b";
  document.getElementById("result").innerHTML = "";
  document.getElementById("summaryText").innerHTML = "";
}