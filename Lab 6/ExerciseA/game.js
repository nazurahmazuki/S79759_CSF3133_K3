var gameStarted = false;
var wins = 0;
var losses = 0;
var draws = 0;
var results = [];
var roundNumber = 0;

function startGame() {
  var playerName = document.getElementById("playerName").value;

  if (playerName === "") {
    alert("Please enter your name.");
    return;
  }

  document.getElementById("result").innerHTML = "Welcome, " + playerName + "!";
  document.getElementById("startTime").innerHTML = "Start time: " + Date();
  gameStarted = true;
}

function getComputerChoice() {
  var choices = ["rock", "paper", "scissors"];
  var randomIndex = Math.floor(Math.random() * 3);
  return choices[randomIndex];
}

function playRound(playerChoice) {
  if (!gameStarted) {
    alert("Click Start Game first.");
    return;
  }

  var computerChoice = getComputerChoice();
  var resultText = "";
  var resultColor = "";

  if (playerChoice === computerChoice) {
    resultText = "Draw";
    resultColor = "grey";
    draws++;
  } else if (
    (playerChoice === "rock" && computerChoice === "scissors") ||
    (playerChoice === "scissors" && computerChoice === "paper") ||
    (playerChoice === "paper" && computerChoice === "rock")
  ) {
    resultText = "Win";
    resultColor = "green";
    wins++;
  } else {
    resultText = "Lose";
    resultColor = "red";
    losses++;
  }

  // Update Images
  document.getElementById("playerImg").src = playerChoice + ".png";
  document.getElementById("computerImg").src = computerChoice + ".png";

  // Update Text & Color
  var resultElement = document.getElementById("result");
  resultElement.innerHTML =
    "You chose " +
    playerChoice +
    ". Computer chose " +
    computerChoice +
    ". Result: " +
    resultText +
    "!";
  resultElement.style.color = resultColor;

  // Update Scoreboard
  document.getElementById("wins").innerHTML = wins;
  document.getElementById("losses").innerHTML = losses;
  document.getElementById("draws").innerHTML = draws;

  // Update History Table
  roundNumber++;
  var table = document.getElementById("history");
  table.innerHTML +=
    "<tr><td>" +
    roundNumber +
    "</td><td>" +
    playerChoice +
    "</td><td>" +
    computerChoice +
    "</td><td>" +
    resultText +
    "</td></tr>";

  // Store result for summary
  results.push(resultText);
}

function showSummary() {
  if (results.length === 0) {
    alert("No rounds played yet.");
    return;
  }

  var totalWins = 0;
  for (var i = 0; i < results.length; i++) {
    if (results[i] === "Win") {
      totalWins++;
    }
  }

  var percentage = Math.round((totalWins / results.length) * 100);
  alert("You played " + results.length + " rounds and won " + percentage + "%");
}

function resetGame() {
  wins = 0;
  losses = 0;
  draws = 0;
  results = [];
  roundNumber = 0;

  document.getElementById("wins").innerHTML = 0;
  document.getElementById("losses").innerHTML = 0;
  document.getElementById("draws").innerHTML = 0;
  document.getElementById("result").innerHTML = "";
  document.getElementById("result").style.color = "";

  // Clear table rows except the header
  var table = document.getElementById("history");
  while (table.rows.length > 1) {
    table.deleteRow(1);
  }

  // Reset images
  document.getElementById("playerImg").src = "rock.png";
  document.getElementById("computerImg").src = "rock.png";

  gameStarted = false;
}
