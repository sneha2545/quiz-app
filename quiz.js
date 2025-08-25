// Quiz data
const quizData = [
  {
    question: "What is the capital of France?",
    options: ["Berlin", "London", "Paris", "Madrid"],
    answer: "Paris"
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Jupiter", "Saturn"],
    answer: "Mars"
  },
  {
    question: "Who wrote 'Romeo and Juliet'?",
    options: ["William Wordsworth", "William Shakespeare", "John Keats", "Charles Dickens"],
    answer: "William Shakespeare"
  },
  {
    question: "What is the largest ocean on Earth?",
    options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
    answer: "Pacific Ocean"
  },
  {
    question: "What is the boiling point of water?",
    options: ["90°C", "100°C", "110°C", "120°C"],
    answer: "100°C"
  }
];

let currentQuestion = 0;
let score = 0;
let selectedOption = null;

const quizContainer = document.getElementById("quiz");
const resultContainer = document.getElementById("result");
const submitBtn = document.getElementById("submit");
const retryBtn = document.getElementById("retry");
const showAnswerBtn = document.getElementById("showAnswer");
const progressBar = document.getElementById("progress");

function updateProgressBar() {
  const percent = ((currentQuestion) / quizData.length) * 100;
  progressBar.innerHTML = `<div class='progress-bar-inner' style='width:${percent}%;'></div><span class='progress-label'>Question ${currentQuestion + 1} of ${quizData.length}</span>`;
}

function loadQuestion() {
  const data = quizData[currentQuestion];
  let optionsHtml = "";
  data.options.forEach(option => {
    optionsHtml += `<label class="option"><input type="checkbox" name="option" value="${option}">${option}</label>`;
  });
  quizContainer.innerHTML = `
    <div class="question">${data.question}</div>
    <div class="options">${optionsHtml}</div>
  `;
  document.querySelectorAll(".option input[type='checkbox']").forEach(box => {
    box.addEventListener("change", function() {
      document.querySelectorAll(".option").forEach(b => b.classList.remove("selected"));
      if (this.checked) {
        this.parentElement.classList.add("selected");
        selectedOption = this.value;
        // Uncheck other boxes
        document.querySelectorAll(".option input[type='checkbox']").forEach(other => {
          if (other !== this) other.checked = false;
        });
      } else {
        selectedOption = null;
      }
    });
  });
  resultContainer.textContent = "";
  updateProgressBar();
}

function showResult() {
  quizContainer.innerHTML = "";
  progressBar.innerHTML = "";
  resultContainer.textContent = `Your Score: ${score} / ${quizData.length}`;
  submitBtn.classList.add("hide");
  retryBtn.classList.remove("hide");
  showAnswerBtn.classList.remove("hide");
}

submitBtn.addEventListener("click", function() {
  if (!selectedOption) {
    resultContainer.textContent = "Please select an option!";
    return;
  }
  let feedback = "";
  if (selectedOption === quizData[currentQuestion].answer) {
    score++;
    feedback = "Correct!";
  } else {
    feedback = `Incorrect! Correct answer: ${quizData[currentQuestion].answer}`;
  }
  resultContainer.textContent = feedback;
  currentQuestion++;
  selectedOption = null;
  if (currentQuestion < quizData.length) {
    setTimeout(loadQuestion, 1000);
  } else {
    setTimeout(showResult, 1000);
  }
});

retryBtn.addEventListener("click", function() {
  currentQuestion = 0;
  score = 0;
  selectedOption = null;
  submitBtn.classList.remove("hide");
  retryBtn.classList.add("hide");
  showAnswerBtn.classList.add("hide");
  loadQuestion();
});

showAnswerBtn.addEventListener("click", function() {
  let answers = quizData.map((q, i) => `${i + 1}. ${q.answer}`).join("<br>");
  resultContainer.innerHTML = `<b>Answers:</b><br>${answers}`;
});

loadQuestion();