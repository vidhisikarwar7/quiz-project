// QUIZ QUESTIONS
const quizData = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlinks Text Mark Language",
            "None of these"
        ],
        correct: 0
    },
    {
        question: "Which language is used for styling web pages?",
        options: ["HTML", "Java", "CSS", "Python"],
        correct: 2
    },
    {
        question: "JavaScript is used for?",
        options: ["Styling", "Structure", "Logic", "Design"],
        correct: 2
    },
    {
        question: "Which tag is used to create a hyperlink?",
        options: ["<link>", "<a>", "<href>", "<url>"],
        correct: 1
    },
    {
        question: "Which symbol is used for ID selector in CSS?",
        options: [".", "#", "*", "&"],
        correct: 1
    },
    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        options: ["var", "int", "string", "float"],
        correct: 0
    },
    {
        question: "Which HTML tag is used for the largest heading?",
        options: ["<h6>", "<heading>", "<h1>", "<head>"],
        correct: 2
    },
    {
        question: "Which CSS property changes text color?",
        options: ["background-color", "font-style", "color", "text-align"],
        correct: 2
    },
    {
        question: "Which company developed JavaScript?",
        options: ["Google", "Microsoft", "Netscape", "Oracle"],
        correct: 2
    },
    {
        question: "Which HTML tag is used to insert an image?",
        options: ["<img>", "<image>", "<pic>", "<src>"],
        correct: 0
    }
];

// HTML ELEMENTS
const questionEl = document.getElementById("question");
const optionButtons = document.querySelectorAll(".option");
const nextBtn = document.getElementById("next-btn");

// VARIABLES
let currentQuestionIndex = 0;
let score = 0;

// LOAD QUESTION
function loadQuestion() {
    const currentQuestion = quizData[currentQuestionIndex];
    questionEl.innerText = currentQuestion.question;

    optionButtons.forEach((button, index) => {
        button.innerText = currentQuestion.options[index];
        button.disabled = false;
        button.style.backgroundColor = "#3a3a3a";
    });
}

// OPTION CLICK
optionButtons.forEach((button, index) => {
    button.addEventListener("click", () => {
        const correctAnswer = quizData[currentQuestionIndex].correct;

        if (index === correctAnswer) {
            button.style.backgroundColor = "green";
            score++;
        } else {
            button.style.backgroundColor = "red";
        }

        optionButtons.forEach(btn => btn.disabled = true);
    });
});

// NEXT BUTTON
nextBtn.addEventListener("click", () => {
    currentQuestionIndex++;

    if (currentQuestionIndex < quizData.length) {
        loadQuestion();
    } else {
        questionEl.innerText = "Quiz Completed 🎉";
        document.querySelector(".options").innerHTML =
            `<h3>Your Score: ${score} / ${quizData.length}</h3>`;
        nextBtn.style.display = "none";
    }
});

// START QUIZ
loadQuestion();
