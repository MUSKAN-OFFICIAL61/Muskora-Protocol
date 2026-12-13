// =====================================
// MUSKORA - PAGE 07
// THE EVIDENCE ROOM
// =====================================


// 1. CHECK PREVIOUS PAGE

const evidence = JSON.parse(
    sessionStorage.getItem("room09Evidence") || "[]"
);

const roomCompleted =
    sessionStorage.getItem("room09Completed");

const requiredEvidence = [
    "desk",
    "computer",
    "cabinet",
    "wall"
];

const hasAllEvidence = requiredEvidence.every(
    item => evidence.includes(item)
);

if (roomCompleted !== "true" || !hasAllEvidence) {

    window.location.replace("page6.html");

}


// 2. HTML ELEMENTS

const evidenceCount =
    document.getElementById("evidenceCount");

const questionTag =
    document.getElementById("questionTag");

const questionProgress =
    document.getElementById("questionProgress");

const questionTitle =
    document.getElementById("questionTitle");

const questionDescription =
    document.getElementById("questionDescription");

const optionsContainer =
    document.getElementById("optionsContainer");

const answerFeedback =
    document.getElementById("answerFeedback");

const feedbackIcon =
    document.getElementById("feedbackIcon");

const feedbackMessage =
    document.getElementById("feedbackMessage");

const nextQuestion =
    document.getElementById("nextQuestion");

const progressBar =
    document.getElementById("progressBar");

const questionPanel =
    document.getElementById("questionPanel");

const revelationSection =
    document.getElementById("revelationSection");

const continueButton =
    document.getElementById("continueButton");


// 3. EVIDENCE COUNTER

evidenceCount.textContent =
    evidence.length + " / 4 VERIFIED";


// 4. QUESTION DATABASE

const questions = [

    {

        tag: "QUESTION_01",

        title: "Who was operating the system?",

        description:
            "Analyse the classified document discovered inside ROOM 09.",

        options: [

            "OPERATOR_07",

            "OPERATOR_09",

            "OPERATOR_12",

            "UNKNOWN OPERATOR"

        ],

        correct: 1,

        hint:
            "Look carefully at the classified document. It contains the original operator's identity.",

        explanation:
            "CORRECT. The classified document identifies OPERATOR_09 as the original operator."

    },


    {

        tag: "QUESTION_02",

        title: "Where was the shutdown initiated?",

        description:
            "The recovered computer record contains the location of the shutdown.",

        options: [

            "SERVER ROOM",

            "CONTROL CENTER",

            "ROOM 09",

            "EXTERNAL NETWORK"

        ],

        correct: 2,

        hint:
            "Remember the message recovered from the computer workstation.",

        explanation:
            "CORRECT. The system shutdown was initiated from inside ROOM 09."

    },


    {

        tag: "QUESTION_03",

        title: "Should the system logs be trusted?",

        description:
            "The wall markings contain a suspicious warning. What does it suggest?",

        options: [

            "YES, ALL LOGS ARE AUTHENTIC",

            "NO, THE LOGS MAY BE MANIPULATED",

            "THE LOGS ARE MISSING",

            "THE SYSTEM NEVER SHUT DOWN"

        ],

        correct: 1,

        hint:
            "Read the warning written on the wall: DON'T TRUST THE SYSTEM LOGS.",

        explanation:
            "CORRECT. Someone may have manipulated the system logs to hide the truth."

    }

];


// 5. GAME STATE

let currentQuestion = Number(
    sessionStorage.getItem("page7Progress") || "0"
);

let selectedAnswer = null;

let answerConfirmed = false;


// PREVENT INVALID PROGRESS

currentQuestion = Math.max(
    0,
    Math.min(currentQuestion, questions.length)
);


// 6. RESTORE COMPLETION

if (sessionStorage.getItem("page7Completed") === "true") {

    showRevelation();

}

else {

    loadQuestion();

}


// 7. LOAD QUESTION

function loadQuestion() {

    if (currentQuestion >= questions.length) {

        completeInvestigation();

        return;

    }

    const question = questions[currentQuestion];

    selectedAnswer = null;

    answerConfirmed = false;


    questionTag.textContent = question.tag;

    questionProgress.textContent =
        String(currentQuestion + 1).padStart(2, "0") +
        " / 03";


    questionTitle.textContent = question.title;

    questionDescription.textContent =
        question.description;


    progressBar.style.width =
        (currentQuestion / questions.length * 100) + "%";


    optionsContainer.innerHTML = "";


    question.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.className = "answer-option";

        button.dataset.answer = index;


        button.innerHTML = `

            <span>${String.fromCharCode(65 + index)}</span>

            <span>${option}</span>

            <span>→</span>

        `;


        button.addEventListener("click", function() {

            selectAnswer(index, button);

        });


        optionsContainer.appendChild(button);

    });


    feedbackIcon.textContent = "◈";

    feedbackMessage.textContent =
        "Select your deduction to continue.";


    answerFeedback.style.borderLeftColor =
        "var(--cyan)";


    nextQuestion.disabled = true;

    nextQuestion.textContent =
        "CONFIRM DEDUCTION →";

}


// 8. SELECT ANSWER

function selectAnswer(index, button) {

    if (answerConfirmed) return;


    selectedAnswer = index;


    document.querySelectorAll(".answer-option").forEach(
        option => {

            option.classList.remove("selected");

        }
    );


    button.classList.add("selected");


    feedbackIcon.textContent = "◈";

    feedbackMessage.textContent =
        "Deduction selected. Confirm your answer.";


    nextQuestion.disabled = false;

}


// 9. CONFIRM ANSWER

nextQuestion.addEventListener("click", function() {

    if (selectedAnswer === null || answerConfirmed) return;


    const question = questions[currentQuestion];


    // WRONG ANSWER

    if (selectedAnswer !== question.correct) {

        const selectedButton =
            optionsContainer.querySelector(
                `[data-answer="${selectedAnswer}"]`
            );


        selectedButton.classList.add("wrong");

        selectedButton.classList.remove("selected");


        feedbackIcon.textContent = "✕";

        feedbackMessage.textContent =
            "INCORRECT. " + question.hint;


        answerFeedback.style.borderLeftColor =
            "var(--red)";


        nextQuestion.disabled = true;


        // Allow another attempt

        selectedAnswer = null;


        return;

    }


    // CORRECT ANSWER

    answerConfirmed = true;


    const buttons =
        document.querySelectorAll(".answer-option");


    buttons.forEach(button => {

        button.disabled = true;


        if (
            Number(button.dataset.answer) === question.correct
        ) {

            button.classList.add("correct");

        }

    });


    feedbackIcon.textContent = "✓";

    feedbackMessage.textContent =
        question.explanation;


    answerFeedback.style.borderLeftColor =
        "#27e58a";


    nextQuestion.textContent =
        currentQuestion === 2
            ? "COMPLETE INVESTIGATION →"
            : "NEXT QUESTION →";


    nextQuestion.disabled = false;

});


// 10. NEXT QUESTION

nextQuestion.addEventListener("click", function() {

    if (!answerConfirmed) return;


    currentQuestion++;


    sessionStorage.setItem(
        "page7Progress",
        currentQuestion
    );


    if (currentQuestion >= questions.length) {

        completeInvestigation();

    }

    else {

        loadQuestion();

    }

});


// 11. COMPLETE INVESTIGATION

function completeInvestigation() {

    sessionStorage.setItem(
        "page7Completed",
        "true"
    );


    progressBar.style.width = "100%";


    questionPanel.style.display = "none";


    document.querySelector(".evidence-section").style.display =
        "none";


    document.querySelector(".analysis-section").style.display =
        "none";


    showRevelation();

}


// 12. REVELATION

function showRevelation() {

    questionPanel.style.display = "none";


    document.querySelector(".evidence-section").style.display =
        "none";


    document.querySelector(".analysis-section").style.display =
        "none";


    revelationSection.classList.add("active");

}


// 13. NEXT PAGE

continueButton.addEventListener("click", function() {

    if (
        sessionStorage.getItem("page7Completed") !== "true"
    ) {

        return;

    }


    window.location.href = "page8.html";

});