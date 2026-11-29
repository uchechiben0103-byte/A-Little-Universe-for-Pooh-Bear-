


// =====================================
// EJIRO'S BIRTHDAY EXPERIENCE
// =====================================

// MAGICAL BACKGROUND STARS

const starsContainer = document.getElementById("stars");

for (let i = 0; i < 65; i++) {
  const star = document.createElement("span");

  star.className = "star";
  star.textContent = Math.random() > 0.5 ? "✦" : "·";

  star.style.left = Math.random() * 100 + "%";
  star.style.top = Math.random() * 100 + "%";
  star.style.fontSize = (Math.random() * 12 + 5) + "px";
  star.style.animationDelay = Math.random() * 4 + "s";
  star.style.animationDuration = (Math.random() * 3 + 2) + "s";

  starsContainer.appendChild(star);
}


// ENTER THE EXPERIENCE

function enterExperience() {
  document.getElementById("welcome").classList.remove("active");
  document.getElementById("main").classList.add("active");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}


// OPEN FINAL BIRTHDAY MESSAGE

function openLetter() {
  document.getElementById("envelope").classList.add("hidden");
  document.getElementById("letter").classList.add("open");
}


// =====================================
// MEMORY QUIZ
// =====================================

const questions = [
  {
    question: "Where did we go on our first date?",
    answers: ["Lagos Bistro", "Objection Cafe", "A cinema", "A beach"],
    correct: 0
  },
  {
    question: "What was the little ring you used to ask me out made from?",
    answers: ["Chocolate", "Haribo", "A diamond", "A flower"],
    correct: 1
  },
  {
    question: "Who is the best team in the world?",
    answers: ["Chelsea", "Arsenal", "Manchester United", "Liverpool"],
    correct: 2
  },
  {
    question: "What's our anniversary date?",
    answers: ["10th August", "10th September", "10th October", "10th November"],
    correct: 1
  }
];

let currentQuestion = 0;
let score = 0;
let questionAnswered = false;


function loadQuestion() {
  const q = questions[currentQuestion];

  document.getElementById("question").textContent = q.question;

  document.getElementById("quizProgress").textContent =
    String(currentQuestion + 1).padStart(2, "0") +
    " / " + String(questions.length).padStart(2, "0");

  document.getElementById("progressBar").style.width =
    ((currentQuestion + 1) / questions.length * 100) + "%";

  document.getElementById("quizFeedback").textContent = "";
  document.getElementById("nextQuestion").classList.add("hidden");

  const answersBox = document.getElementById("answers");
  answersBox.innerHTML = "";

  questionAnswered = false;

  q.answers.forEach((answer, index) => {
    const button = document.createElement("button");

    button.className = "answer-btn";
    button.textContent = answer;

    button.addEventListener("click", () => {
      selectAnswer(index);
    });

    answersBox.appendChild(button);
  });
}


function selectAnswer(selected) {
  if (questionAnswered) return;

  questionAnswered = true;

  const q = questions[currentQuestion];
  const buttons = document.querySelectorAll(".answer-btn");

  buttons.forEach((button, index) => {
    button.disabled = true;

    if (index === q.correct) {
      button.classList.add("correct");
    }

    if (index === selected && selected !== q.correct) {
      button.classList.add("wrong");
    }
  });

  if (selected === q.correct) {
    score++;
    document.getElementById("quizFeedback").textContent =
      "Correct! You remember that one. ❤️";
  } else {
    document.getElementById("quizFeedback").textContent =
      "Not quite! The correct answer is " + q.answers[q.correct] + ". 🧡";
  }

  const nextButton = document.getElementById("nextQuestion");

  nextButton.textContent =
    currentQuestion === questions.length - 1
      ? "SEE MY RESULT ✦"
      : "NEXT QUESTION →";

  nextButton.classList.remove("hidden");
}


function nextQuestion() {
  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    loadQuestion();
  } else {
    showQuizResult();
  }
}


function showQuizResult() {
  document.getElementById("answers").innerHTML = "";
  document.getElementById("quizFeedback").textContent = "";
  document.getElementById("nextQuestion").classList.add("hidden");
  document.getElementById("question").textContent = "Your little memory score";

  const result = document.getElementById("quizResult");
  result.classList.remove("hidden");

  let message = "";

  if (score === questions.length) {
    message = "Perfect! You remember every little detail. 🥹";
  } else if (score >= 2) {
    message = "Not bad! Those memories are still with you. ❤️";
  } else {
    message = "Looks like we need another memory date! 😂";
  }

  result.innerHTML = `
    <h3>${score} / ${questions.length}</h3>
    <p>${message}</p>
    <button class="gold-btn" onclick="restartQuiz()">PLAY AGAIN</button>
  `;
}


function restartQuiz() {
  currentQuestion = 0;
  score = 0;

  document.getElementById("quizResult").classList.add("hidden");
  loadQuestion();
}


// =====================================
// HARIBO SECRET PUZZLE
// =====================================

function checkPuzzle() {
  const answer = document
    .getElementById("puzzleAnswer")
    .value
    .trim()
    .toLowerCase();

  const feedback = document.getElementById("puzzleFeedback");
  const secret = document.getElementById("secretMessage");

  if (answer === "haribo") {
    feedback.textContent = "You got it! 🧡";
    secret.classList.remove("hidden");
    document.getElementById("puzzleAnswer").disabled = true;
  } else {
    feedback.textContent =
      "Not quite, Pooh Bear! Think about that sweet little ring. 😂";
  }
}


// =====================================
// SURPRISE GIFT REVEAL
// =====================================

function revealGift() {
  const gift = document.getElementById("giftReveal");

  gift.classList.remove("hidden");

  gift.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
}


// =====================================
// BIRTHDAY CELEBRATION
// =====================================

function celebrate() {
  const footer = document.querySelector(".finale");

  for (let i = 0; i < 55; i++) {
    const particle = document.createElement("span");

    particle.textContent = ["✦", "♥", "✧", "✨"][
      Math.floor(Math.random() * 4)
    ];

    particle.style.position = "fixed";
    particle.style.left = Math.random() * 100 + "vw";
    particle.style.top = "-20px";
    particle.style.color = i % 2 === 0 ? "#d6b36a" : "#f2d99c";
    particle.style.fontSize = (Math.random() * 16 + 10) + "px";
    particle.style.pointerEvents = "none";
    particle.style.zIndex = "9999";

    document.body.appendChild(particle);

    const duration = Math.random() * 2500 + 2000;
    const drift = (Math.random() - 0.5) * 180;

    const animation = particle.animate(
      [
        {
          transform: "translate(0, 0) rotate(0deg)",
          opacity: 1
        },
        {
          transform: `translate(${drift}px, 105vh) rotate(500deg)`,
          opacity: 0
        }
      ],
      {
        duration: duration,
        easing: "ease-in"
      }
    );

    animation.onfinish = () => particle.remove();
  }

  footer.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
}


// =====================================
// PHOTO GALLERY
// =====================================

function viewPhoto(photo) {
  const lightbox = document.getElementById("photoLightbox");
  const expanded = document.getElementById("expandedPhoto");

  expanded.src = photo.src;
  lightbox.classList.remove("hidden");
}


function closePhoto() {
  document.getElementById("photoLightbox").classList.add("hidden");
}


// INITIALISE QUIZ

loadQuestion();
