const quotes = {
  easy: [
    "Practice makes perfect",
    "Coding is fun",
    "Keep learning daily"
  ],
  medium: [
    "The quick brown fox jumps over the lazy dog",
    "JavaScript makes websites interactive",
    "Consistency is the key to success"
  ],
  hard: [
    "Developers build amazing things by writing code and learning constantly",
    "Typing fast requires focus, accuracy, and regular practice every day",
    "Challenges help us grow stronger and smarter with each experience"
  ]
};

const quoteEl = document.getElementById("quote");
const inputEl = document.getElementById("input");
const startBtn = document.getElementById("startBtn");
const resetBtn = document.getElementById("resetBtn");
const timeEl = document.getElementById("time");
const wpmEl = document.getElementById("wpm");
const accuracyEl = document.getElementById("accuracy");
const bestWPMEl = document.getElementById("bestWPM");
const difficultySelect = document.getElementById("difficulty");
const themeToggle = document.getElementById("themeToggle");
const summary = document.getElementById("summary");
const sumLevel = document.getElementById("sumLevel");
const sumWPM = document.getElementById("sumWPM");
const sumAcc = document.getElementById("sumAcc");
const closeSummary = document.getElementById("closeSummary");

let timer, timeLeft, startTime, currentQuote;
let bestWPM = localStorage.getItem("bestWPM") || 0;
bestWPMEl.textContent = bestWPM;

// 🌓 Theme toggle
if (localStorage.getItem("theme") === "dark") document.body.classList.add("dark");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
  themeToggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});

// 🎯 Start Test
startBtn.addEventListener("click", startTest);
resetBtn.addEventListener("click", resetTest);
closeSummary.addEventListener("click", () => summary.classList.add("hidden"));

function startTest() {
  const level = difficultySelect.value;
  const quoteList = quotes[level];
  currentQuote = quoteList[Math.floor(Math.random() * quoteList.length)];
  quoteEl.innerHTML = currentQuote.split("").map(c => `<span>${c}</span>`).join("");
  inputEl.value = "";
  inputEl.disabled = false;
  inputEl.focus();
  startBtn.disabled = true;

  timeLeft = level === "easy" ? 45 : level === "hard" ? 90 : 60;
  timeEl.textContent = timeLeft;
  startTime = new Date();

  timer = setInterval(updateTimer, 1000);
}

function updateTimer() {
  timeLeft--;
  timeEl.textContent = timeLeft;
  if (timeLeft <= 0) endTest();
}

inputEl.addEventListener("input", () => {
  const inputChars = inputEl.value.split("");
  const quoteChars = quoteEl.querySelectorAll("span");
  let correctChars = 0;

  quoteChars.forEach((charSpan, i) => {
    const typedChar = inputChars[i];
    if (!typedChar) {
      charSpan.classList.remove("correct", "incorrect");
    } else if (typedChar === charSpan.textContent) {
      charSpan.classList.add("correct");
      charSpan.classList.remove("incorrect");
      correctChars++;
    } else {
      charSpan.classList.add("incorrect");
      charSpan.classList.remove("correct");
    }
  });

  const timeElapsed = (getTotalTime() - timeLeft) / 60;
  const wordsTyped = inputChars.length / 5;
  const wpm = Math.round(wordsTyped / timeElapsed);
  const accuracy = Math.round((correctChars / quoteChars.length) * 100);

  wpmEl.textContent = isFinite(wpm) ? wpm : 0;
  accuracyEl.textContent = isFinite(accuracy) ? accuracy : 0;

  if (inputEl.value === currentQuote) endTest();
});

function getTotalTime() {
  const level = difficultySelect.value;
  return level === "easy" ? 45 : level === "hard" ? 90 : 60;
}

function endTest() {
  clearInterval(timer);
  inputEl.disabled = true;
  startBtn.disabled = false;

  const wpm = parseInt(wpmEl.textContent);
  const accuracy = parseInt(accuracyEl.textContent);
  const level = difficultySelect.value;

  if (wpm > bestWPM) {
    bestWPM = wpm;
    localStorage.setItem("bestWPM", bestWPM);
    bestWPMEl.textContent = bestWPM;
  }

  sumLevel.textContent = level.toUpperCase();
  sumWPM.textContent = wpm;
  sumAcc.textContent = accuracy;
  summary.classList.remove("hidden");
}

function resetTest() {
  clearInterval(timer);
  inputEl.value = "";
  inputEl.disabled = true;
  quoteEl.textContent = "Click “Start Test” to begin...";
  timeEl.textContent = getTotalTime();
  wpmEl.textContent = "0";
  accuracyEl.textContent = "0";
  startBtn.disabled = false;
}
