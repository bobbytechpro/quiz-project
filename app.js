
const QUESTIONS = [
  {
    prompt: "What color are apples?",
    options: { a: "Red/Green", b: "Purple", c: "Orange" },
    answer: "a",
  },
  {
    prompt: "What color are bananas?",
    options: { a: "Teal", b: "Magenta", c: "Yellow" },
    answer: "c",
  },
  {
    prompt: "What color are strawberries?",
    options: { a: "Yellow", b: "Red", c: "Blue" },
    answer: "b",
  },
  {
    prompt: "What year did Nigeria gain independence?",
    options: { a: "1980", b: "1240", c: "1960" },
    answer: "c",
  },
  {
    prompt: "What year did South Africa host the FIFA World Cup?",
    options: { a: "2006", b: "1994", c: "2010", d: "2002" },
    answer: "c",
  },
  {
    prompt: "Which of these options is the capital of Nigeria?",
    options: { a: "Ogun State", b: "Rivers State", c: "Lagos State", d: "Abuja (FCT)" },
    answer: "d",
  },
  {
    prompt: "Who was the main actor in the blockbuster movie The Matrix Resurrections?",
    options: { a: "Tobey Maguire", b: "Ramsey Nouah", c: "Johnny Depp", d: "Keanu Reeves" },
    answer: "d",
  },
  {
    prompt: "When did The Mummy movie come out?",
    options: { a: "4 May 1999", b: "10 March 2001", c: "4 August 1992", d: "7 April 2005" },
    answer: "a",
  },
  {
    prompt: "What continent is Panama located in?",
    options: { a: "Asia", b: "Europe", c: "Africa", d: "South America" },
    answer: "d",
  },
  {
    prompt: "How many years make 1 decade?",
    options: { a: "2 years", b: "6 years", c: "14 years", d: "10 years" },
    answer: "d",
  },
  {
    prompt: "How many years make 1 century?",
    options: { a: "4 years", b: "20 years", c: "68 years", d: "100 years" },
    answer: "d",
  },
];

let index = 0;
let score = 0;
let selected = null;

const progressEl = document.getElementById("progress");
const progressBar = document.getElementById("progress-bar");
const questionEl = document.getElementById("question-text");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const quizView = document.getElementById("quiz-view");
const resultView = document.getElementById("result-view");
const scoreText = document.getElementById("score-text");
const restartBtn = document.getElementById("restart-btn");

function renderQuestion() {
  if (progressBar) {
  progressBar.style.width = `${((index + 1) / QUESTIONS.length) * 100}%`;
}
  const current = QUESTIONS[index];
  selected = null;
  nextBtn.disabled = true;
  progressEl.textContent = `Question ${index + 1} of ${QUESTIONS.length}`;
  questionEl.textContent = current.prompt;
  optionsEl.innerHTML = "";

  Object.entries(current.options).forEach(([key, label]) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.textContent = `${key.toUpperCase()}) ${label}`;
    btn.addEventListener("click", () => {
      selected = key;
      nextBtn.disabled = false;
      [...optionsEl.children].forEach((el) => el.classList.remove("selected"));
      btn.classList.add("selected");
    });
    optionsEl.appendChild(btn);
  });
}

nextBtn.addEventListener("click", () => {
  if (!selected) return;
  if (selected === QUESTIONS[index].answer) score += 1;

  index += 1;
  if (index < QUESTIONS.length) {
    renderQuestion();
  } else {
    quizView.classList.add("hidden");
    resultView.classList.remove("hidden");
    progressEl.textContent = "Completed";
    scoreText.textContent = `You got ${score}/${QUESTIONS.length} correct`;
  }
});

restartBtn.addEventListener("click", () => {
  index = 0;
  score = 0;
  resultView.classList.add("hidden");
  quizView.classList.remove("hidden");
  renderQuestion();
});

renderQuestion();