const quizData = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlinks and Text Markup",
            "Home Tool Markup Language"
        ],
        answer: 0
    },
    {
        question: "Which CSS property controls text size?",
        options: ["font-style", "text-size", "font-size", "text-style"],
        answer: 2
    },
    {
        question: "Which language adds interactivity to a website?",
        options: ["HTML", "CSS", "JavaScript", "Python"],
        answer: 2
    },
    {
        question: "Which symbol is used for IDs in CSS?",
        options: [".", "#", "*", "&"],
        answer: 1
    },
    {
        question: "Which method is used to select an element by ID in JavaScript?",
        options: [
            "getElementById()",
            "querySelectorAll()",
            "getElementsByClass()",
            "selectById()"
        ],
        answer: 0
    }
];

const questionEl = document.getElementById("question");
const optionBtns = document.querySelectorAll(".option-btn");
const nextBtn = document.getElementById("nextBtn");
const restartBtn = document.getElementById("restartBtn");
const scoreEl = document.getElementById("score");

let currentQuestion = 0;
let score = 0;

function loadQuestion() {
    const currentQuiz = quizData[currentQuestion];
    questionEl.textContent = currentQuiz.question;

    optionBtns.forEach((btn, index) => {
        btn.textContent = currentQuiz.options[index];
        btn.classList.remove("correct", "wrong");
        btn.disabled = false;
    });
}

optionBtns.forEach((btn, index) => {
    btn.addEventListener("click", () => {
        const correctAnswer = quizData[currentQuestion].answer;

        if (index === correctAnswer) {
            btn.classList.add("correct");
            score++;
        } else {
            btn.classList.add("wrong");
            optionBtns[correctAnswer].classList.add("correct");
        }

        optionBtns.forEach(button => button.disabled = true);
    });
});

nextBtn.addEventListener("click", () => {
    currentQuestion++;

    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    questionEl.textContent = "Quiz Completed!";
    document.getElementById("options").classList.add("hide");
    nextBtn.classList.add("hide");
    scoreEl.classList.remove("hide");
    restartBtn.classList.remove("hide");

    scoreEl.textContent = `Your Score: ${score} / ${quizData.length}`;
}

restartBtn.addEventListener("click", () => {
    currentQuestion = 0;
    score = 0;
    document.getElementById("options").classList.remove("hide");
    nextBtn.classList.remove("hide");
    scoreEl.classList.add("hide");
    restartBtn.classList.add("hide");

    loadQuestion();
});

loadQuestion();
