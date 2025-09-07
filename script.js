const game = () => {
  let playerScore = 0;
  let computerScore = 0;

  // DOM Elements
  const introScreen = document.querySelector(".intro");
  const matchScreen = document.querySelector(".match");
  const playButton = document.querySelector(".intro button");
  const options = document.querySelectorAll(".options button");
  const playerHand = document.querySelector(".player-hand");
  const computerHand = document.querySelector(".computer-hand");
  const hands = document.querySelectorAll(".hands img");
  const winner = document.querySelector(".winner");
  const playerScoreEl = document.querySelector(".player-score p");
  const computerScoreEl = document.querySelector(".computer-score p");

  const choiceImages = {
    rock: "image/rock.png",
    paper: "image/paper.png",
    scissors: "image/scissors.png"
  };

  // Start Game
  playButton.addEventListener("click", () => {
    introScreen.classList.add("fadeOut");
    matchScreen.classList.add("fadeIn");
  });

  // Play Match
  options.forEach(option => {
    option.addEventListener("click", function () {
      const playerChoice = this.textContent.toLowerCase();
      const choices = ["rock", "paper", "scissors"];
      const computerChoice = choices[Math.floor(Math.random() * 3)];

      // Start shake animations
      playerHand.style.animation = "shakePlayer 2s ease";
      computerHand.style.animation = "shakeComputer 2s ease";

      // Reset winner animation
      winner.classList.remove("animate");
      winner.textContent = "Shaking hands...";

      setTimeout(() => {
        // Update hands
        playerHand.src = choiceImages[playerChoice];
        computerHand.src = choiceImages[computerChoice];

        // Compare results
        compareHands(playerChoice, computerChoice);

        // Animate winner
        winner.classList.add("animate");

        // Update scores
        playerScoreEl.textContent = playerScore;
        computerScoreEl.textContent = computerScore;
      }, 2000);
    });
  });

  // Remove animation after hands finish shaking
  hands.forEach(hand => {
    hand.addEventListener("animationend", function () {
      this.style.animation = "";
    });
  });

  function compareHands(playerChoice, computerChoice) {
    if (playerChoice === computerChoice) {
      winner.textContent = "It's a tie!";
      winner.style.color = "#f39c12";
      return;
    }

    if (
      (playerChoice === "rock" && computerChoice === "scissors") ||
      (playerChoice === "paper" && computerChoice === "rock") ||
      (playerChoice === "scissors" && computerChoice === "paper")
    ) {
      winner.textContent = "Player Wins!";
      winner.style.color = "#2ecc71";
      playerScore++;
    } else {
      winner.textContent = "Computer Wins!";
      winner.style.color = "#e74c3c";
      computerScore++;
    }
  }
};

game();