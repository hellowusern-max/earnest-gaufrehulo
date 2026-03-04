const questions = [
    {
        question: "من هو أول الأنبياء؟",
        answers: [
            { text: "آدم عليه السلام", correct: true },
            { text: "نوح عليه السلام", correct: false },
            { text: "إبراهيم عليه السلام", correct: false },
            { text: "محمد ﷺ", correct: false }
        ]
    },
    {
        question: "كم عدد سور القرآن الكريم؟",
        answers: [
            { text: "110 سورة", correct: false },
            { text: "114 سورة", correct: true },
            { text: "120 سورة", correct: false },
            { text: "116 سورة", correct: false }
        ]
    },
    {
        question: "ما هي أطول سورة في القرآن الكريم؟",
        answers: [
            { text: "آل عمران", correct: false },
            { text: "النساء", correct: false },
            { text: "البقرة", correct: true },
            { text: "المائدة", correct: false }
        ]
    },
    {
        question: "من هو الصحابي الملقب بالفاروق؟",
        answers: [
            { text: "أبو بكر الصديق", correct: false },
            { text: "عمر بن الخطاب", correct: true },
            { text: "عثمان بن عفان", correct: false },
            { text: "علي بن أبي طالب", correct: false }
        ]
    },
    {
        question: "في أي شهر نزل القرآن الكريم؟",
        answers: [
            { text: "شوال", correct: false },
            { text: "رجب", correct: false },
            { text: "شعبان", correct: false },
            { text: "رمضان", correct: true }
        ]
    }
];

let currentQuestionIndex = 0;
let score = 0;

const questionText = document.getElementById('question-text');
const answerButtons = document.getElementById('answer-buttons');
const resultContainer = document.getElementById('result-container');
const questionContent = document.getElementById('question-content');
const scoreText = document.getElementById('score-text');

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    showQuestion();
}

function showQuestion() {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    questionText.innerText = currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement('button');
        button.innerText = answer.text;
        button.addEventListener('click', () => selectAnswer(answer));
        answerButtons.appendChild(button);
    });
}

function resetState() {
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(answer) {
    if (answer.correct) {
        score++;
    }
    
    currentQuestionIndex++;
    
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    questionContent.classList.add('hide');
    resultContainer.classList.remove('hide');
    scoreText.innerText = `لقد أجبت على ${score} من أصل ${questions.length} أسئلة بشكل صحيح!`;

              window.location.href="/googl.html";

}

startQuiz();
