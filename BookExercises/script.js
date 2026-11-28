// Questions Array (Stores questions, options, and correct answers)
const questions = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Tech Modern Language",
      "Hyperlink and Text Management Language",
      "Home Tool Markup Language"
    ],
    answer: 0
  },
  {
    question: "Which CSS property controls the text size?",
    options: ["font-style", "text-size", "font-size", "text-style"],
    answer: 2
  },
  {
    question: "Which of the following is NOT a JavaScript data type?",
    options: ["String", "Boolean", "Float", "Undefined"],
    answer: 2
  },
  {
    question: "Which HTML tag is used to define an internal style sheet?",
    options: ["<script>", "<css>", "<style>", "<link>"],
    answer: 2
  },
  {
    question: "Which method is used to select an element by ID in JavaScript?",
    options: [
      "document.getElement(id)",
      "document.getElementById(id)",
      "document.querySelectorAll(id)",
      "document.queryId(id)"
    ],
    answer: 1
  }
];

let shuffledQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let timerInterval;
const TIME_LIMIT = 15; // 15 seconds per question
let timeLeft = TIME_LIMIT;

// Function: Shuffle Questions Array
function shuffleQuestions() {
  shuffledQuestions = [...questions].sort(() => Math.random() - 0.5);
}

// Function: Start Countdown Timer
function startTimer() {
  timeLeft = TIME_LIMIT;
  document.getElementById("timer").innerText = timeLeft;

  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    timeLeft--;
    document.getElementById("timer").innerText = timeLeft;

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      handleTimeout();
    }
  }, 1000);
}

// Function: Display Current Question & Options
function displayQuestion() {
  const q = shuffledQuestions[currentQuestionIndex];
  
  document.getElementById("question-number").innerText = `Question ${currentQuestionIndex + 1} of ${shuffledQuestions.length}`;
  document.getElementById("question-text").innerText = q.question;

  const optionsContainer = document.getElementById("options-container");
  optionsContainer.innerHTML = "";

  // Reset feedback & next button
  const feedbackEl = document.getElementById("feedback");
  feedbackEl.classList.add("hidden");
  document.getElementById("next-btn").classList.add("hidden");

  q.options.forEach((optionText, index) => {
    const btn = document.createElement("button");
    btn.classList.add("option-btn");
    btn.innerText = optionText;
    btn.onclick = () => checkAnswer(index);
    optionsContainer.appendChild(btn);
  });

  startTimer();
}

// Function: Check Selected Answer & Update Score
function checkAnswer(selectedIndex) {
  clearInterval(timerInterval);

  const q = shuffledQuestions[currentQuestionIndex];
  const optionButtons = document.querySelectorAll(".option-btn");
  const feedbackEl = document.getElementById("feedback");

  // Disable all option buttons after selection
  optionButtons.forEach(btn => (btn.disabled = true));

  if (selectedIndex === q.answer) {
    score++;
    optionButtons[selectedIndex].classList.add("correct");
    feedbackEl.innerText = "Correct Answer!";
    feedbackEl.className = "feedback correct";
  } else {
    optionButtons[selectedIndex].classList.add("incorrect");
    optionButtons[q.answer].classList.add("correct"); // Show correct answer
    feedbackEl.innerText = "Incorrect Answer!";
    feedbackEl.className = "feedback incorrect";
  }

  feedbackEl.classList.remove("hidden");
  document.getElementById("next-btn").classList.remove("hidden");
}

// Function: Handle Timer Timeout
function handleTimeout() {
  const q = shuffledQuestions[currentQuestionIndex];
  const optionButtons = document.querySelectorAll(".option-btn");
  const feedbackEl = document.getElementById("feedback");

  optionButtons.forEach(btn => (btn.disabled = true));
  optionButtons[q.answer].classList.add("correct");

  feedbackEl.innerText = "Time's up!";
  feedbackEl.className = "feedback incorrect";
  feedbackEl.classList.remove("hidden");
  document.getElementById("next-btn").classList.remove("hidden");
}

// Function: Move to Next Question or Finish Quiz
function nextQuestion() {
  currentQuestionIndex++;

  if (currentQuestionIndex < shuffledQuestions.length) {
    displayQuestion();
  } else {
    finishQuiz();
  }
}

// Function: Start / Restart Quiz
function startQuiz() {
  score = 0;
  currentQuestionIndex = 0;
  
  shuffleQuestions();

  document.getElementById("start-screen").classList.add("hidden");
  document.getElementById("score-footer").classList.add("hidden");
  document.getElementById("quiz-box").classList.remove("hidden");

  displayQuestion();
}

// Function: Display Final Score Screen
function finishQuiz() {
  clearInterval(timerInterval);
  
  document.getElementById("quiz-box").classList.add("hidden");
  document.getElementById("score-footer").classList.remove("hidden");
  document.getElementById("score-text").innerText = `Your Score: ${score} / ${shuffledQuestions.length}`;
}