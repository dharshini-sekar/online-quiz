// ----------- Dashboard Setup ------------
let name = prompt("Enter your name:");
document.getElementById("greet").innerText = `Hello ${name}! Ready for the quiz?`;

function showDateTime() {
  let now = new Date();
  document.getElementById("date").innerText = now.toLocaleString();
}
setInterval(showDateTime, 1000);

// ----------- Quiz Data ------------
let questions = [
  {
    question: "What is the capital of India?",
    options: ["Mumbai", "Delhi", "Kolkata", "Chennai"],
    answer: "Delhi"
  },
  {
    question: "2 + 2 = ?",
    options: ["3", "4", "5", "2"],
    answer: "4"
  },
  {
    question: "HTML stands for?",
    options: [
      "Hyper Trainer Marking Language",
      "Hyper Text Markup Language",
      "Hyper Text Marketing Language",
      "Hyper Tool Multi Language"
    ],
    answer: "Hyper Text Markup Language"
  },
  {
    question: "Which of these is a programming language?",
    options: ["HTML", "CSS", "Python", "HTTP"],
    answer: "Python"
  },
  {
    question: "Who developed JavaScript?",
    options: ["Microsoft", "Brendan Eich", "Elon Musk", "Google"],
    answer: "Brendan Eich"
  }
];

let current = 0;
let score = 0;
let timer;
let timeLeft = 30;

// ----------- Start Quiz ------------
document.getElementById("startBtn").onclick = startQuiz;

function startQuiz() {
  document.getElementById("dashboard").style.display = "none";
  current = 0;
  score = 0;
  showQuestion();
  startTimer();
}

// ----------- Show Question ------------
function showQuestion() {
  clearInterval(timer); // stop previous timer
  timeLeft = 30; // reset timer

  let q = questions[current];
  document.getElementById("main").innerHTML = `
    <h3>Question ${current + 1} of ${questions.length}</h3>
    <p>${q.question}</p>
    ${q.options.map(o => `<button class='optBtn'>${o}</button>`).join('')}
    <p id="timer">Time Left: ${timeLeft}s</p>
  `;

  document.querySelectorAll(".optBtn").forEach(btn => {
    btn.onclick = () => checkAnswer(btn.innerText);
  });

  startTimer(); // start new timer
}

// ----------- Check Answer ------------
function checkAnswer(selected) {
  if (selected === questions[current].answer) {
    score++;
  }
  current++;

  if (current < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

// ----------- Timer ------------
function startTimer() {
  timer = setInterval(() => {
    timeLeft--;
    let timerEl = document.getElementById("timer");
    if (timerEl) {
      timerEl.innerText = `Time Left: ${timeLeft}s`;
    }

    if (timeLeft <= 0) {
      clearInterval(timer);
      current++;

      if (current < questions.length) {
        showQuestion();
      } else {
        showResult();
      }
    }
  }, 1000);
}

// ----------- Show Result ------------
function showResult() {
  clearInterval(timer);

  let percent = (score / questions.length) * 100;
  let message = percent >= 50 ? "Good Job! 🎉" : "Keep Practicing! 💪";

  // Save score
  let previousScores = JSON.parse(localStorage.getItem("quizScores")) || [];
  previousScores.push({
    name,
    score,
    total: questions.length,
    date: new Date().toLocaleString()
  });
  localStorage.setItem("quizScores", JSON.stringify(previousScores));

  document.getElementById("main").innerHTML = `
    <h2>Your Score: ${score}/${questions.length}</h2>
    <h3>${message}</h3>
    <button onclick="showReport()">View Report</button>
    <button onclick="restartQuiz()">Play Again</button>
  `;
}

// ----------- Restart Quiz ------------
function restartQuiz() {
  document.getElementById("dashboard").style.display = "block";
  document.getElementById("main").innerHTML = "";
}

// ----------- Report Page ------------
function showReport() {
  let data = JSON.parse(localStorage.getItem("quizScores")) || [];

  if (data.length === 0) {
    document.getElementById("main").innerHTML = "<p>No previous results found.</p>";
    return;
  }

  let html = `
    <h2>📊 Quiz Report</h2>
    <table style="margin:auto;border-collapse:collapse;" border="1">
      <tr>
        <th>Name</th>
        <th>Score</th>
        <th>Date</th>
      </tr>
  `;

  data.forEach(r => {
    html += `
      <tr>
        <td>${r.name}</td>
        <td>${r.score}/${r.total}</td>
        <td>${r.date}</td>
      </tr>
    `;
  });

  html += `</table><br>
           <button onclick='restartQuiz()'>Go to Dashboard</button>`;

  document.getElementById("main").innerHTML = html;
}