// Simple question bank
const questions = [
  {
    question: "What is 5 + 3?",
    options: ["6", "7", "8", "9"],
    answer: "8"
  },
  {
    question: "What is 12 - 4?",
    options: ["6", "8", "7", "9"],
    answer: "8"
  },
  {
    question: "What is 3 x 3?",
    options: ["6", "9", "12", "8"],
    answer: "9"
  },

  {
    question: "what is 76/2?",
    options : ["26","24","28","22"],
    answer : "28"
  }
];

let currentQuestion = 0;
let xp = parseInt(localStorage.getItem('xp')) || 0;
let level = Math.floor(xp / 100) + 1;
let badges = JSON.parse(localStorage.getItem('badges')) || [];

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const xpEl = document.getElementById("xp");
const levelEl = document.getElementById("level");
const badgesEl = document.getElementById("badges");
const progressBar = document.getElementById("progressBar");

function loadQuestion() {
  const q = questions[currentQuestion];
  questionEl.textContent = q.question;
  optionsEl.innerHTML = "";
  q.options.forEach(opt => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.onclick = () => checkAnswer(opt);
    optionsEl.appendChild(btn);
  });
}

function checkAnswer(selected) {
  const correct = questions[currentQuestion].answer;
  if (selected === correct) {
    xp += 20;
    localStorage.setItem("xp", xp);
    updateStats();
    checkBadges();
  }
  currentQuestion++;
  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    questionEl.textContent = "🎉 You've completed the quiz!";
    optionsEl.innerHTML = "";
    document.getElementById("nextBtn").style.display = "none";
  }
}

function updateStats() {
  level = Math.floor(xp / 100) + 1;
  xpEl.textContent = xp;
  levelEl.textContent = level;
  progressBar.style.width = (xp % 100) + "%";
}

function checkBadges() {
  if (xp >= 60 && !badges.includes("Math Whiz")) {
    badges.push("Math Whiz");
    localStorage.setItem("badges", JSON.stringify(badges));
  }
  badgesEl.textContent = badges.length ? badges.join(", ") : "None";
}

document.getElementById("nextBtn").addEventListener("click", loadQuestion);

// Initialize
updateStats();
checkBadges();
loadQuestion();
