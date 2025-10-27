let volume = 0;
let timeLeft = 10;
let gameStarted = false;
let timerInterval;

const btn = document.getElementById("volumeBtn");
const score = document.getElementById("score");
const msg = document.getElementById("message");
const timer = document.getElementById("timer");

btn.addEventListener("click", () => {
  if (!gameStarted) {
    startGame();
  } else {
    volume++;
    score.textContent = `Volume: ${volume}`;
    btn.classList.add("pump");

    setTimeout(() => {
      btn.classList.remove("pump");
    }, 200);
  }
});

function startGame() {
  gameStarted = true;
  volume = 0;
  timeLeft = 10;
  score.textContent = "Volume: 0";
  msg.textContent = "";
  btn.textContent = "CLICK!";

  timerInterval = setInterval(() => {
    timeLeft--;
    timer.textContent = `Time Left: ${timeLeft}s`;

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      endGame();
    }
  }, 1000);
}

function endGame() {
  gameStarted = false;
  btn.textContent = "Play Again";
  timer.textContent = "Time's up!";
  
  if (volume < 10) {
    msg.textContent = "😴 That was quiet... Try again!";
  } else if (volume < 20) {
    msg.textContent = "🎶 Not bad! You're getting louder!";
  } else {
    msg.textContent = "🚀 EARS DESTROYED! You're a volume legend!";
  }
}
