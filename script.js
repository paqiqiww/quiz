const questions = [
  {
    question: "Apa ibu kota Indonesia?",
    options: ["Jakarta", "Bandung", "Surabaya", "Medan"],
    answer: 0
  },
  {
    question: "Siapa penemu telepon?",
    options: ["Albert Einstein", "Alexander Graham Bell", "Isaac Newton", "Thomas Edison"],
    answer: 1
  },
  {
    question: "Planet terdekat dengan Matahari?",
    options: ["Bumi", "Venus", "Merkurius", "Mars"],
    answer: 2
  }
];

let currentQuestion = 0;
let score = 0;
let timer;
let timeLeft = 15;

function showQuestion() {
  const q = questions[currentQuestion];
  document.getElementById("question").textContent = q.question;
  const buttons = document.querySelectorAll(".option-btn");
  buttons.forEach((btn, index) => {
    btn.textContent = q.options[index];
    btn.disabled = false;
    btn.style.background = "rgba(37, 99, 235, 0.8)";
    btn.style.opacity = 1;
  });
  document.getElementById("score").textContent = `Skor: ${score}`;
  timeLeft = 15;
  document.getElementById("timer").textContent = `Waktu: ${timeLeft}`;
  clearInterval(timer);
  timer = setInterval(countdown, 1000);
}

function countdown() {
  timeLeft--;
  document.getElementById("timer").textContent = `Waktu: ${timeLeft}`;
  if(timeLeft <= 0) {
    clearInterval(timer);
    disableOptions();
    nextQuestion();
  }
}

function disableOptions() {
  const buttons = document.querySelectorAll(".option-btn");
  buttons.forEach(btn => btn.disabled = true);
}

function checkAnswer(index) {
  const buttons = document.querySelectorAll(".option-btn");
  disableOptions();
  clearInterval(timer);
  if(index === questions[currentQuestion].answer) {
    score++;
    buttons[index].style.background = "rgba(16, 185, 129, 0.85)";
  } else {
    buttons[index].style.background = "rgba(239, 68, 68, 0.85)";
    buttons[questions[currentQuestion].answer].style.background = "rgba(16, 185, 129, 0.85)";
  }
  document.getElementById("score").textContent = `Skor: ${score}`;
}

function nextQuestion() {
  currentQuestion++;
  if(currentQuestion >= questions.length) {
    showModal();
  } else {
    showQuestion();
  }
}

function showModal() {
  document.getElementById("final-score").textContent = `Skor akhir: ${score}/${questions.length}`;
  document.getElementById("modal").style.display = "flex";
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
  currentQuestion = 0;
  score = 0;
  showQuestion();
}

// Initialize
showQuestion();
