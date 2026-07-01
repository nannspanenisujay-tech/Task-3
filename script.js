const questions = [
{
    question: "What is the capital of India?",
    answers: ["Delhi", "Mumbai", "Chennai", "Hyderabad"],
    correct: "Delhi"
},
{
    question: "Which language is used for web pages?",
    answers: ["Python", "Java", "HTML", "C++"],
    correct: "HTML"
},
{
    question: "2 + 8 = ?",
    answers: ["8", "9", "10", "11"],
    correct: "10"
},
{
    question: "Which planet is called the Red Planet?",
    answers: ["Earth", "Mars", "Venus", "Jupiter"],
    correct: "Mars"
},
{
    question: "CSS stands for?",
    answers: [
        "Cascading Style Sheets",
        "Computer Style Sheets",
        "Creative Style System",
        "Colorful Style Sheet"
    ],
    correct: "Cascading Style Sheets"
}
];

let currentQuestion = 0;
let score = 0;
let time = 15;
let timer;

const question = document.getElementById("question");
const answers = document.getElementById("answers");
const nextBtn = document.getElementById("next-btn");

function loadQuestion() {

    clearInterval(timer);
    time = 15;
    startTimer();

    document.getElementById("question-number").innerText =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    document.getElementById("progress-bar").style.width =
        ((currentQuestion + 1) / questions.length) * 100 + "%";

    const q = questions[currentQuestion];

    question.innerText = q.question;
    answers.innerHTML = "";

    q.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerText = answer;
        button.classList.add("option");

        button.addEventListener("click", () => checkAnswer(button, answer));

        answers.appendChild(button);
    });
}

function checkAnswer(button, answer) {

    clearInterval(timer);

    const correct = questions[currentQuestion].correct;

    if (answer === correct) {
        score++;
        button.classList.add("correct");
    } else {
        button.classList.add("wrong");
    }

    Array.from(answers.children).forEach(btn => {
        btn.disabled = true;

        if (btn.innerText === correct) {
            btn.classList.add("correct");
        }
    });
}

function startTimer() {

    document.getElementById("timer").innerText =
        `Time Left: ${time}s`;

    timer = setInterval(() => {
        time--;

        document.getElementById("timer").innerText =
            `Time Left: ${time}s`;

        if (time <= 0) {
            clearInterval(timer);

            Array.from(answers.children).forEach(btn => {
                btn.disabled = true;

                if (btn.innerText === questions[currentQuestion].correct) {
                    btn.classList.add("correct");
                }
            });
        }
    }, 1000);
}

nextBtn.addEventListener("click", () => {

    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        document.querySelector(".quiz-container").innerHTML = `
            <h2>🎉 Quiz Completed!</h2>
            <h3>Your Score: ${score}/${questions.length}</h3>
            <h3>Percentage: ${Math.round((score/questions.length)*100)}%</h3>
            <br>
            <button onclick="location.reload()">Play Again</button>
        `;
    }
});

loadQuestion();