let quiz = [
        {
            q: "What is the place value of 7 in 4782?",
            a: [7, 70, 700, 7000],
            ca: 700,
        },
        {
            q: "Which of the following is an even number?",
            a: [68, 23, 45, 91],
            ca: 68,
        },
        {
            q: "Which shape has 3 sides?",
            a: ["Square", "Rectangle", "Circle", "Triangle"],
            ca: "Triangle",
        },
        {
            q: "What is the third degree (superlative degree) of the adjective 'good'",
            a: ["better", "best", "more better", "most best"],
            ca: "best",
        },
        {
            q: "What is 1/2 of 60?",
            a: [20, 25, 30, 40],
            ca: 30,
        },
    ],
    counter = 0,
    startQuizBtn = document.getElementById("start-btn"),
    quizPage = document.getElementById("quiz-screen"),
    question = document.getElementById("question-text"),
    answers = document.getElementById("answers-container"),
    score = document.getElementById("score"),
    scoreProgress = 0,
    qNumberAndProgress = 1,
    progress = document.getElementById("progress"),
    currentQ = document.getElementById("current-question"),
    totalQ = document.getElementById("total-questions"),
    nextBtn = document.getElementById("next-btn"),
    result = document.getElementById("result-screen"),
    fScore = document.getElementById("final-score"),
    restart = document.getElementById("restart-btn"),
    mcqHTML = "";

startQuizBtn.addEventListener("click", (e) => {
    e.target.parentElement.classList.remove("active");
    quizPage.classList.add("active");
    currentQ.innerText = 1;
    totalQ.innerText = quiz.length;
    score.innerText = scoreProgress;
    question.innerText = quiz[0].q;
    for (let i = 0; i < quiz[0].a.length; i++) {
        mcqHTML += `<div class="answer-btn">${quiz[counter].a[i]}</div>`;
    }
    answers.innerHTML = mcqHTML;
});

answers.addEventListener("click", showAnswer);

function showAnswer(e) {
    if (e.target.classList.contains("answer-btn")) {
        if (e.target.innerText == quiz[counter].ca) {
            e.target.classList.add("correct");
            scoreChange();
        } else {
            e.target.classList.add("incorrect");
            document.querySelectorAll(".answer-btn").forEach((e) => {
                if (e.innerText == quiz[counter].ca) {
                    e.classList.add("correct");
                }
            });
        }
        nextBtn.classList.remove("screen");
        progressChange();
        answers.removeEventListener("click", showAnswer);
        nextBtn.addEventListener("click", nextQuestion);
    }
}
function scoreChange() {
    ++scoreProgress;
    score.innerText = scoreProgress;
}

function progressChange() {
    progress.style.width = (qNumberAndProgress / quiz.length) * 100 + "%";
}

function nextQuestion() {
    if (qNumberAndProgress < quiz.length) {
        ++counter;
        ++qNumberAndProgress;
        currentQ.innerText = qNumberAndProgress;
        question.innerText = quiz[counter].q;
        mcqHTML = "";
        for (let i = 0; i < quiz[counter].a.length; i++) {
            mcqHTML += `<div class="answer-btn">${quiz[counter].a[i]}</div>`;
        }
        answers.innerHTML = mcqHTML;
        nextBtn.removeEventListener("click", nextQuestion);
        answers.addEventListener("click", showAnswer);
        nextBtn.classList.add("screen");
    } else {
        showResult();
    }
}

function showResult() {
    quizPage.classList.remove("active");
    result.classList.add("active");
    fScore.innerText = scoreProgress;
    document.getElementById("max-score").innerHTML = quiz.length;
    restart.addEventListener("click", (e) => window.location.reload());
}

