
// EduSmart Quiz

const questions = [
    {
        question: "Which tag is used to create a paragraph in HTML?",
        options: ["<h1>", "<p>", "<img>", "<table>"],
        answer: 1
    },
    {
        question: "Which tag is used to insert an image?",
        options: ["<image>", "<img>", "<picture>", "<src>"],
        answer: 1
    },
    {
        question: "Which language is used to style a webpage?",
        options: ["HTML", "Python", "CSS", "Java"],
        answer: 2
    },
    {
        question: "Which tag is used to create a link?",
        options: ["<link>", "<a>", "<href>", "<p>"],
        answer: 1
    },
    {
        question: "Which tag is used for the largest heading?",
        options: ["<h6>", "<head>", "<h1>", "<title>"],
        answer: 2
    }
];

let currentQuestion = 0;
let score = 0;
let timeLeft = 60;
let timer;

function showQuestion() {

    let q = questions[currentQuestion];

    document.getElementById("question-number").innerText =
        "Question " + (currentQuestion + 1) + " of " + questions.length;

    document.getElementById("question").innerText = q.question;

    let options = document.getElementById("options");
    options.innerHTML = "";

    q.options.forEach(function(option, index) {

        let label = document.createElement("label");

        let radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "answer";
        radio.value = index;

        label.appendChild(radio);
        label.appendChild(document.createTextNode(option));

        options.appendChild(label);
    });

    document.getElementById("next-btn").innerText =
        currentQuestion === questions.length - 1
        ? "Submit Quiz"
        : "Next Question";
}

function nextQuestion() {

    let selected = document.querySelector(
        'input[name="answer"]:checked'
    );

    if (selected === null) {
        alert("Please select an answer!");
        return;
    }

    if (Number(selected.value) === questions[currentQuestion].answer) {
        score++;
    }

    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        showQuestion();
    } else {
        finishQuiz();
    }
}

function finishQuiz() {

    clearInterval(timer);

    document.querySelector(".quiz-box").innerHTML =
        "<h2>Quiz Completed!</h2>" +
        "<h3>Your Score: " + score + " / " + questions.length + "</h3>" +
        "<p>Thank you for completing the quiz.</p>" +
        '<button onclick="location.reload()">Try Again</button>';
}

function startTimer() {

    timer = setInterval(function() {

        timeLeft--;

        document.getElementById("timer").innerText =
            "Time Left: " + timeLeft + "s";

        if (timeLeft <= 0) {
            finishQuiz();
        }

    }, 1000);
}

showQuestion();
startTimer();
