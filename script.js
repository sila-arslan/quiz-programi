const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const restartButton = document.getElementById("restart-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const resultButton = document.getElementById("result-btn");
const progressBar = document.getElementById("progress");


const quizQuestions = [
    {
        questions: "Dünyanın en uzun nehri geleneksel olarak hangisidir?",
        answers: [
            {text: "Mississippi Nehri", correct: false},
            {text: "Nil Nehri", correct: true},
            {text: "Amazon Nehri", correct: false},
            {text: "Yangtze Nehri", correct: false},
        ]
    },
    {
        questions: "Antik Dünyanın Yedi Harikasından günümüze kadar ayakta kalmayı başaran hangisidir?",
        answers: [
            {text: "Babil'in Asma Bahçeleri", correct: false},
            {text: "Keops Piramidi", correct: true},
            {text: "Rodos Heykeli", correct: false},
            {text: "İskendiriye Feneri", correct: false},
        ]
    },
    {
        questions: "Bir atomun çekirdeğinde bulunan temel parçacıklar hangileridir?",
        answers: [
            {text: "Proton ve Nötron", correct: true},
            {text: "Sadece Nötron", correct: false},
            {text: "Proton ve Elektron", correct: false},
            {text: "Elektron ve Nötron", correct: false},
        ]
    },
    {
        questions: "Ünlü roman 'Savaş ve Barış'ın yazarı kimdir?",
        answers: [
            {text: "Anton Çehov", correct: false},
            {text: "Lev Tolstoy", correct: true},
            {text: "Fydor Dostoyevski", correct: false},
            {text: "Ivan Turgenyev", correct: false},
        ]
    },
    {
        questions: "Geleneksel olarak dünyanın en kalabalık ikimci ülkesi hangisidir?",
        answers: [
            {text: "Çin", correct: false},
            {text: "Hindistan", correct: true},
            {text: "ABD", correct: false},
            {text: "Endonezya", correct: false},
        ]
    },
];

let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;

totalQuestionsSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

startButton.addEventListener("click",startQuiz);
restartButton.addEventListener("click",restartQuiz);

function startQuiz(){
    console.log(answersContainer.children);

    currentQuestionIndex = 0;
    score = 0;
    scoreSpan.textContent = 0;
    currentQuestionSpan.textContent = 1;
    progressBar.style.width = "0%";

    startScreen.classList.remove("active");
    resultScreen.classList.remove("active");
    quizScreen.classList.add("active");

    showQuestion();
}
function showQuestion(){
    answersDisabled = false;

    const currentQuestion = quizQuestions[currentQuestionIndex];

    currentQuestionSpan.textContent = currentQuestionIndex + 1;

    const progressPercent = currentQuestionIndex / quizQuestions.length * 100;
    progressBar.style.width = progressPercent + "%";

    questionText.textContent = currentQuestion.questions;

    answersContainer.textContent = "";

    currentQuestion.answers.forEach(answer =>{
        const button = document.createElement("button");
        button.textContent = answer.text;
        button.classList.add("answer-btn");

        button.dataset.correct = answer.correct;

        button.addEventListener("click", selectAnswer);

        answersContainer.appendChild(button);
    });
}
function selectAnswer(event){
    if(answersDisabled) return;

    answersDisabled = true;

    const selectedButton = event.target;
    const isCorrect = selectedButton.dataset.correct === "true"

    Array.from(answersContainer.children).forEach((button =>{
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }else if (button === selectedButton) {
            button.classList.add("incorrect");
        }
    }));

    if(isCorrect){
        score++;
        scoreSpan.textContent = score;
    }

    setTimeout(() => {
        currentQuestionIndex++;

        if(currentQuestionIndex < quizQuestions.length){
            showQuestion();
        } else {
            showResults();
        }
    },100);
}
function showResults(){
    quizScreen.classList.remove("active");
    resultScreen.classList.add("active");

    finalScoreSpan.textContent = score;

    const percentage = (score/quizQuestions.length) * 100;

    if(percentage === 100) {
        resultMessage.textContent = "Çok iyisin!";
    } else if(percentage >= 80){
        resultMessage.textContent = "İyisin ama gelişmelisin";
    } else if(percentage >= 60){
        resultMessage.textContent = "Devam Et, öğrenmeye devam";
    } else if(percentage >= 40){
        resultMessage.textContent = "Kötü değil ama eksikler fazla";
    } else {
        resultMessage.textContent = "Daha çok çalışmalısın";
    }

}
function restartQuiz(){
    startQuiz();
}