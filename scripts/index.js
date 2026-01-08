// ===============================
// HÄMTA ELEMENT FRÅN DOM
// ===============================
const word = document.getElementById("word"); // Ordet som ska skrivas
const text = document.getElementById("text"); // Input-fältet
const scoreEl = document.getElementById("score"); // Poäng
const timeEl = document.getElementById("time"); // Tid
const endgameEl = document.getElementById("end-game-container"); // Game over-overlay

// ===============================
// ARRAY MED ORD
// ===============================
const words = [
  "variable",
  "function",
  "array",
  "object",
  "boolean",
  "string",
  "number",
  "loop",
  "condition",
  "event",
  "callback",
  "promise",
  "async",
  "await",
  "dom",
  "element",
  "listener",
  "framework",
  "debug",
  "algorithm"
];

// ===============================
// VARIABLER FÖR SPELETS TILLSTÅND
// ===============================
let randomWord; // Nuvarande ord
let score = 0;  // Startpoäng
let time = 10;  // Starttid

// ===============================
// DEL 1 – SPELLOGIK
// ===============================

// Hämtar ett slumpmässigt ord från arrayen
function getRandomWord() {
  return words[Math.floor(Math.random() * words.length)];
}

// Lägger ett nytt ord i DOM
function addWordToDOM() {
  randomWord = getRandomWord();
  word.innerText = randomWord;
}

// Ökar poängen med +1
function updateScore() {
  score++;
  scoreEl.innerText = score;
}

// ===============================
// DEL 2 – TIMER & GAME OVER
// ===============================

// Uppdaterar tiden i DOM
function updateTime() {
  timeEl.innerText = time + "s";
}

// Visar game over-skärmen när tiden är slut
function gameOver() {
  endgameEl.style.display = "flex"; // CSS använder flex
  endgameEl.innerHTML = `
    <h1>Time ran out</h1>
    <p>Your final score is ${score}</p>
    <button onclick="location.reload()">Reload</button>
  `;
}

// Timer som körs varje sekund
const timeInterval = setInterval(() => {
  time--;          // Minskar tiden med 1
  updateTime();    // Uppdaterar DOM

  if (time === 0) {
    clearInterval(timeInterval); // Stoppar timern
    gameOver();                  // Visar game over
  }
}, 1000);

// ===============================
// STARTA SPELET
// ===============================
addWordToDOM();  // Visar första ordet
updateTime();    // Visar starttid
text.focus();    // Sätter fokus i input-fältet

// ===============================
// EVENT LISTENER – INPUT
// ===============================
text.addEventListener("input", (e) => {
  // Om användaren skriver rätt ord
  if (e.target.value === randomWord) {
    updateScore();   // +1 poäng
    addWordToDOM();  // Nytt ord

    // Enligt kravet: +5 sekunder
    time += 5;

    updateTime();        // Uppdaterar tiden
    e.target.value = ""; // Tömmer input-fältet
  }
});