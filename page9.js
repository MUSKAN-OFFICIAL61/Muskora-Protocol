// =====================================
// MUSKORA - PAGE 09
// CORE CONTAINMENT
// =====================================


// =====================================
// CHECK PREVIOUS PAGE
// =====================================

if (sessionStorage.getItem("page8Unlocked") !== "true") {
    window.location.href = "page8.html";
}


// =====================================
// GAME DATA
// =====================================

const stages = [

    {
        title: "Decision 01 — Isolate the Observer",

        question:
            "An unknown process is monitoring every investigation activity. What should you do?",

        options: [
            {
                text: "Restart the CORE system",
                action: "restart"
            },
            {
                text: "Isolate the Observer process",
                action: "isolate"
            },
            {
                text: "Open the CORE directly",
                action: "open"
            }
        ],

        correct: "isolate",

        success:
            "Correct. The Observer process has been isolated. It can no longer monitor your actions.",

        error:
            "Incorrect. Restarting or opening the CORE could expose the system further. Think about what OPERATOR_09 warned you about."
    },


    {
        title: "Decision 02 — Disconnect External Access",

        question:
            "The diagnostic report shows an active external connection. What should happen next?",

        options: [
            {
                text: "Restore the compromised system logs",
                action: "restore"
            },
            {
                text: "Sever the external uplink",
                action: "disconnect"
            },
            {
                text: "Broadcast the recovered archive",
                action: "broadcast"
            }
        ],

        correct: "disconnect",

        success:
            "Correct. The external uplink is disconnected. Nothing can leave the CORE through that connection.",

        error:
            "Incorrect. The system logs are already compromised. Do not trust or restore them. Focus on the active external connection."
    },


    {
        title: "Decision 03 — Protect the Original Archive",

        question:
            "The original investigation archive has survived. How should you finish the containment protocol?",

        options: [
            {
                text: "Erase the original archive",
                action: "erase"
            },
            {
                text: "Seal the CORE and preserve the archive",
                action: "seal"
            },
            {
                text: "Restart the entire system",
                action: "restart"
            }
        ],

        correct: "seal",

        success:
            "Correct. The CORE is sealed. The original archive remains safe and untouched.",

        error:
            "Incorrect. The operator risked everything to preserve the archive. Do not destroy it or restart the system."
    }

];


// =====================================
// VARIABLES
// =====================================

let currentStage = 0;


// =====================================
// ELEMENTS
// =====================================

const stageTitle = document.getElementById("stageTitle");

const question = document.getElementById("question");

const optionsContainer = document.getElementById("options");

const currentStep = document.getElementById("currentStep");

const progressBar = document.getElementById("progressBar");

const feedback = document.getElementById("feedback");

const feedbackTitle = document.getElementById("feedbackTitle");

const feedbackText = document.getElementById("feedbackText");

const nextBtn = document.getElementById("nextBtn");

const gamePanel = document.querySelector(".game-panel");

const completionPanel = document.getElementById("completionPanel");

const continueBtn = document.getElementById("continueBtn");


// =====================================
// CHECK HTML ELEMENTS
// =====================================

if (
    !stageTitle ||
    !question ||
    !optionsContainer ||
    !currentStep ||
    !progressBar ||
    !feedback ||
    !feedbackTitle ||
    !feedbackText ||
    !nextBtn ||
    !gamePanel ||
    !completionPanel ||
    !continueBtn
) {
    console.error("MUSKORA ERROR: Required HTML elements are missing.");
}


// =====================================
// UPDATE PROGRESS
// =====================================

function updateProgress() {

    const percentage =
        (currentStage / stages.length) * 100;

    progressBar.style.width = `${percentage}%`;

}


// =====================================
// LOAD STAGE
// =====================================

function loadStage() {

    const stage = stages[currentStage];

    stageTitle.textContent = stage.title;

    question.textContent = stage.question;

    currentStep.textContent =
        `0${currentStage + 1}`;

    updateProgress();


    // RESET FEEDBACK

    feedback.classList.add("hidden");

    feedback.classList.remove("error");

    nextBtn.classList.add("hidden");


    // CLEAR OLD OPTIONS

    optionsContainer.innerHTML = "";


    // CREATE NEW OPTIONS

    stage.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.className = "option-btn";

        button.innerHTML = `

            <span class="option-number">
                0${index + 1}
            </span>

            <span class="option-text">
                ${option.text}
            </span>

            <span class="option-arrow">
                →
            </span>

        `;

        button.addEventListener("click", () => {

            checkAnswer(option.action, button);

        });

        optionsContainer.appendChild(button);

    });

}


// =====================================
// CHECK ANSWER
// =====================================

function checkAnswer(selectedAction, selectedButton) {

    const stage = stages[currentStage];

    const allButtons =
        optionsContainer.querySelectorAll(".option-btn");


    // DISABLE OPTIONS

    allButtons.forEach(button => {

        button.disabled = true;

    });


    feedback.classList.remove("hidden");


    // CORRECT ANSWER

    if (selectedAction === stage.correct) {

        selectedButton.classList.add("correct");

        feedback.classList.remove("error");

        feedbackTitle.textContent =
            "✓ PROTOCOL ACCEPTED";

        feedbackText.textContent =
            stage.success;

        nextBtn.classList.remove("hidden");


    }

    // WRONG ANSWER

    else {

        selectedButton.classList.add("wrong");

        feedback.classList.add("error");

        feedbackTitle.textContent =
            "✕ ACTION REJECTED";

        feedbackText.textContent =
            stage.error;


        // ALLOW RETRY

        setTimeout(() => {

            allButtons.forEach(button => {

                button.disabled = false;

            });

            selectedButton.classList.remove("wrong");

        }, 700);

    }

}


// =====================================
// NEXT STAGE
// =====================================

nextBtn.addEventListener("click", () => {

    currentStage++;

    if (currentStage < stages.length) {

        loadStage();

    }

    else {

        completeGame();

    }

});


// =====================================
// COMPLETE GAME
// =====================================

function completeGame() {

    gamePanel.classList.add("hidden");

    completionPanel.classList.remove("hidden");


    // COMPLETE PROGRESS

    progressBar.style.width = "100%";


    // SAVE PAGE 9 COMPLETION

    sessionStorage.setItem("page9Completed", "true");

    sessionStorage.setItem("page9Unlocked", "true");


    console.log("PAGE 09 COMPLETED SUCCESSFULLY");

}


// =====================================
// CONTINUE TO PAGE 10
// =====================================

continueBtn.addEventListener("click", () => {

    if (
        sessionStorage.getItem("page9Completed") === "true"
    ) {

        window.location.href = "page10.html";

    }

    else {

        alert("Complete all containment decisions first.");

    }

});


// =====================================
// START GAME
// =====================================

loadStage();