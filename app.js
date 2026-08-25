let questno=document.querySelector(".question-number")
let quest=document.querySelector(".question")
let radioinput=document.querySelectorAll("input")
let nextBtn=document.querySelector(".next-btn")
let labels=document.querySelectorAll("label")
let spans=document.querySelectorAll("span")

let questions = [
    {
        question: "What does HTML stand for?",
        answers: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlink Text Markup Language",
            "Home Tool Markup Language"
        ],
        correctAnswer: "Hyper Text Markup Language"
    },

    {
        question: "Which tag creates a paragraph?",
        answers: [
            "<h1>",
            "<p>",
            "<div>",
            "<br>"
        ],
        correctAnswer: "<p>"
    },

    {
        question: "Which CSS property changes text color?",
        answers: [
            "background",
            "font-size",
            "color",
            "text-style"
        ],
        correctAnswer: "color"
    },

    {
        question: "Which CSS property adds space inside an element?",
        answers: [
            "margin",
            "padding",
            "border",
            "spacing"
        ],
        correctAnswer: "padding"
    },

    {
        question: "Which keyword creates a variable that can be reassigned?",
        answers: [
            "const",
            "fixed",
            "let",
            "varOnly"
        ],
        correctAnswer: "let"
    },

    {
        question: "Which symbol is used for strict equality?",
        answers: [
            "=",
            "==",
            "===",
            "!="
        ],
        correctAnswer: "==="
    },

    {
        question: "Which method selects the first matching element?",
        answers: [
            "querySelector()",
            "getAll()",
            "selectFirst()",
            "queryElement()"
        ],
        correctAnswer: "querySelector()"
    },

    {
        question: "Which method adds an event listener?",
        answers: [
            "addEvent()",
            "eventListener()",
            "addEventListener()",
            "listen()"
        ],
        correctAnswer: "addEventListener()"
    },

    {
        question: "Which method creates a new HTML element?",
        answers: [
            "newElement()",
            "createElement()",
            "makeElement()",
            "addElement()"
        ],
        correctAnswer: "createElement()"
    },

    {
        question: "Which property gets the value from an input?",
        answers: [
            "text",
            "innerText",
            "value",
            "inputText"
        ],
        correctAnswer: "value"
    }
];

let currentIndex=0

questno.innerText="Question " + (currentIndex+1) +" of "+ questions.length

let displayQuestion=questions[currentIndex]
quest.innerText=displayQuestion.question


for(let i=0;i<displayQuestion.answers.length;i++){
    spans[i].innerText=displayQuestion.answers[i]
}

nextBtn.addEventListener("click",()=>{
    currentIndex++
    if(currentIndex<questions.length){
    displayQuestion=questions[currentIndex]
quest.innerText=displayQuestion.question
questno.innerText="Question " + (currentIndex+1) +" of "+ questions.length



for(let i=0;i<displayQuestion.answers.length;i++){
    spans[i].innerText=displayQuestion.answers[i]
}
    }
})


