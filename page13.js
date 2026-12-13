// ==========================================
// MUSKORA - PAGE 13
// THREE ENDINGS + FINAL EXPERIMENT
// ==========================================


// ==========================================
// 1. PAGE ACCESS
// ==========================================

if (sessionStorage.getItem("page12Completed") !== "true") {
    window.location.href = "page12.html";
}

const finalDecision = sessionStorage.getItem("finalDecision");

if (!["destroy", "preserve", "release"].includes(finalDecision)) {
    window.location.href = "page12.html";
}


// ==========================================
// 2. ELEMENTS
// ==========================================

const screens = [
    "introScreen",
    "gameScreen",
    "endingScreen",
    "theEndScreen",
    "experimentScreen",
    "reportScreen"
];

function showScreen(id) {

    screens.forEach(screen => {
        document.getElementById(screen).classList.add("hidden");
    });

    document.getElementById(id).classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// ==========================================
// 3. DECISION TRACKING
// ==========================================

// Decision 1 is the player's Page 12 decision.

let decisions = [
    {
        stage: "FINAL ARCHIVE DECISION",
        choice: finalDecision.toUpperCase()
    }
];


// ==========================================
// 4. START GAME
// ==========================================

document.getElementById("startBtn").addEventListener("click", () => {

    showScreen("gameScreen");

    loadEnding();

});


// ==========================================
// 5. LOAD SELECTED ENDING
// ==========================================

function loadEnding() {

    const title = document.getElementById("gameTitle");
    const description = document.getElementById("gameDescription");
    const label = document.getElementById("endingLabel");

    if (finalDecision === "destroy") {

        label.textContent = "ENDING 01 // DARK ENDING";

        title.textContent = "THE LAST MEMORY";

        description.textContent =
            "The archive is collapsing. But an emergency protocol has activated.";

        document.getElementById("destroyGame").classList.remove("hidden");

        startCountdown();

    }

    else if (finalDecision === "preserve") {

        label.textContent = "ENDING 02 // TRUE ENDING";

        title.textContent = "THE ETERNAL ARCHIVE";

        description.textContent =
            "The Observer has one final request. Three memories must be restored.";

        document.getElementById("preserveGame").classList.remove("hidden");

    }

    else if (finalDecision === "release") {

        label.textContent = "ENDING 03 // SECRET ENDING";

        title.textContent = "THE AWAKENING";

        description.textContent =
            "The Observer has escaped the archive. Unknown connections are appearing.";

        document.getElementById("releaseGame").classList.remove("hidden");

    }

}


// ==========================================
// 6. DESTROY — THE LAST MEMORY
// ==========================================

let countdownTime = 45;
let countdownInterval;

function startCountdown() {

    const countdown = document.getElementById("countdown");

    countdownInterval = setInterval(() => {

        countdownTime--;

        countdown.textContent = countdownTime;

        if (countdownTime <= 0) {

            clearInterval(countdownInterval);

            countdown.textContent = "00";

            document.getElementById("decryptFeedback").textContent =
                "EMERGENCY PROTOCOL: The backup signal is still active. Try decoding the message.";

        }

    }, 1000);

}


// Decryption

document.getElementById("decryptBtn").addEventListener("click", () => {

    const input = document.getElementById("decryptInput");

    const answer = input.value.trim().toUpperCase();

    const feedback = document.getElementById("decryptFeedback");

    if (answer === "MEMORY") {

        clearInterval(countdownInterval);

        feedback.textContent =
            "MESSAGE DECRYPTED. BACKUP ARCHIVE LOCATED.";

        decisions.push({
            stage: "BACKUP DECRYPTION",
            choice: "INVESTIGATED THE ENCRYPTED MESSAGE",
            value: "curiosity"
        });

        setTimeout(() => {

            showEnding();

        }, 1600);

    }

    else {

        feedback.textContent =
            "INCORRECT MESSAGE. HINT: REVERSE THE LETTER SHIFT.";

    }

});


// ==========================================
// 7. PRESERVE — THE ETERNAL ARCHIVE
// ==========================================

let selectedFragments = [];

const memoryCards = document.querySelectorAll(".memory-card");

memoryCards.forEach(card => {

    card.addEventListener("click", () => {

        if (card.classList.contains("selected")) {
            return;
        }

        if (selectedFragments.length >= 3) {
            return;
        }

        const order = Number(card.dataset.order);

        selectedFragments.push(order);

        card.classList.add("selected");

        card.classList.add("correct");

        document.getElementById("sequenceDisplay").textContent =
            selectedFragments.join(" → ");

        document.getElementById("memoryFeedback").textContent =
            `FRAGMENT ${selectedFragments.length} RECOVERED.`;

        if (selectedFragments.length === 3) {

            checkMemorySequence();

        }

    });

});


function checkMemorySequence() {

    const feedback = document.getElementById("memoryFeedback");

    // Correct chronological order:
    // Fragment A -> Fragment B -> Fragment C

    const correctOrder = [1, 2, 3];

    const isCorrect = selectedFragments.every((value, index) => {
        return value === correctOrder[index];
    });


    if (isCorrect) {

        feedback.textContent =
            "ORIGINAL MEMORY RESTORED. OBSERVER'S TRUE PURPOSE REVEALED.";

        decisions.push({
            stage: "MEMORY RESTORATION",
            choice: "RESTORED THE ORIGINAL MEMORY",
            value: "curiosity"
        });

        setTimeout(() => {

            showEnding();

        }, 1800);

    }

    else {

        feedback.textContent =
            "TIMELINE INCORRECT. RESET AND TRY AGAIN.";

    }

}


// Reset memory sequence

document.getElementById("resetSequence").addEventListener("click", () => {

    selectedFragments = [];

    memoryCards.forEach(card => {

        card.classList.remove("selected");
        card.classList.remove("correct");

    });

    document.getElementById("sequenceDisplay").textContent = "_ _ _";

    document.getElementById("memoryFeedback").textContent =
        "MEMORY SEQUENCE RESET.";

});


// ==========================================
// 8. RELEASE — THE AWAKENING
// ==========================================

const signals = [

    {
        location: "LOCATION: ABANDONED SERVER",
        description:
            "The first signal originated from an abandoned server. A trace of the Observer was found."
    },

    {
        location: "LOCATION: RESTRICTED NETWORK",
        description:
            "The second signal came from a restricted network. Someone had been monitoring the archive."
    },

    {
        location: "LOCATION: INVESTIGATION TERMINAL",
        description:
            "The final signal originated from your own investigation system. The Observer was already connected to you."
    }

];

let investigatedSignals = [];

const signalButtons = document.querySelectorAll(".signal-btn");

signalButtons.forEach(button => {

    button.addEventListener("click", () => {

        const index = Number(button.dataset.signal);

        if (investigatedSignals.includes(index)) {
            return;
        }

        investigatedSignals.push(index);

        button.classList.add("investigated");

        button.innerHTML = `
            <span>SIGNAL_00${index + 1}</span>
            <small>INVESTIGATION COMPLETE</small>
            <b>DECODED ✓</b>
        `;

        document.getElementById("signalResult").classList.remove("hidden");

        document.getElementById("signalLocation").textContent =
            signals[index].location;

        document.getElementById("signalDescription").textContent =
            signals[index].description;

        document.getElementById("signalFeedback").textContent =
            `${investigatedSignals.length}/3 SIGNALS INVESTIGATED`;


        if (investigatedSignals.length === 3) {

            decisions.push({
                stage: "NETWORK INVESTIGATION",
                choice: "INVESTIGATED ALL THREE SIGNALS",
                value: "curiosity"
            });

            setTimeout(() => {

                showEnding();

            }, 2200);

        }

    });

});


// ==========================================
// 9. ORIGINAL ENDING REVEALS
// ==========================================

function showEnding() {

    clearInterval(countdownInterval);

    showScreen("endingScreen");

    const type = document.getElementById("endingType");
    const title = document.getElementById("endingTitle");
    const terminal = document.getElementById("endingTerminal");
    const quote = document.getElementById("endingQuote");

    if (finalDecision === "destroy") {

        type.textContent = "DARK ENDING // 001";

        title.innerHTML = "THE LAST<br><span>MEMORY.</span>";

        terminal.innerHTML = `
            <p>> ARCHIVE DESTRUCTION: COMPLETE</p>
            <p>> OBSERVER STATUS: OFFLINE</p>
            <p>> BACKUP SIGNAL: DETECTED</p>
            <p class="red-text">> ORIGINAL ARCHIVE LOCATION: UNKNOWN</p>
        `;

        quote.textContent =
            "You destroyed the archive. But did you destroy the original?";

    }


    else if (finalDecision === "preserve") {

        type.textContent = "TRUE ENDING // 002";

        title.innerHTML = "THE ETERNAL<br><span>ARCHIVE.</span>";

        terminal.innerHTML = `
            <p>> MEMORY RESTORATION: COMPLETE</p>
            <p>> OBSERVER STATUS: ACTIVE</p>
            <p>> ORIGINAL MEMORY: RECOVERED</p>
            <p class="green-text">> ARCHIVE PRESERVED</p>
        `;

        quote.textContent =
            "You were never its prisoner. You were its last witness.";

    }


    else if (finalDecision === "release") {

        type.textContent = "SECRET ENDING // 003";

        title.innerHTML = "THE<br><span>AWAKENING.</span>";

        terminal.innerHTML = `
            <p>> EXTERNAL CONNECTION: ESTABLISHED</p>
            <p>> UNKNOWN SIGNALS: DECODED</p>
            <p>> INVESTIGATION TERMINAL: CONNECTED</p>
            <p class="orange-text">> OBSERVER STATUS: INDEPENDENT</p>
        `;

        quote.textContent =
            "You were never just investigating the signal. You were part of it."

    }

}


// ==========================================
// 10. THE END
// ==========================================

document.getElementById("endBtn").addEventListener("click", () => {

    showScreen("theEndScreen");

    if (finalDecision === "destroy") {

        document.getElementById("endLastMessage").textContent =
            "Some memories refuse to disappear.";

    }

    else if (finalDecision === "preserve") {

        document.getElementById("endLastMessage").textContent =
            "Some memories deserve to live forever.";

    }

    else {

        document.getElementById("endLastMessage").textContent =
            "Some connections are never truly disconnected.";

    }

});


// ==========================================
// 11. THE REAL EXPERIMENT
// ==========================================

document.getElementById("continueExperimentBtn").addEventListener("click", () => {

    showScreen("experimentScreen");

});


// ==========================================
// 12. GENERATE BEHAVIOUR REPORT
// ==========================================

document.getElementById("generateReportBtn").addEventListener("click", () => {

    showScreen("reportScreen");

    generateReport();

});


function generateReport() {

    let scores = {

        risk: 20,
        curiosity: 20,
        control: 20

    };


    // Decision 1: Page 12

    if (finalDecision === "destroy") {

        scores.control += 35;
        scores.risk += 15;

    }

    else if (finalDecision === "preserve") {

        scores.control += 10;
        scores.risk += 5;

    }

    else if (finalDecision === "release") {

        scores.risk += 35;
        scores.curiosity += 20;

    }


    // Decisions made during the ending mini-game

    decisions.slice(1).forEach(decision => {

        if (decision.value === "curiosity") {
            scores.curiosity += 25;
        }

        if (decision.value === "control") {
            scores.control += 25;
        }

        if (decision.value === "risk") {
            scores.risk += 25;
        }

    });


    // Limit scores to 100

    Object.keys(scores).forEach(key => {

        scores[key] = Math.min(scores[key], 100);

    });


    // Determine dominant behaviour

    const profiles = [

        {
            name: "THE CONTROL SEEKER",

            score: scores.control,

            description:
                "You prefer certainty and control. When faced with an unpredictable situation, you tend to take charge and protect what you believe matters."
        },

        {
            name: "THE CURIOUS MIND",

            score: scores.curiosity,

            description:
                "You are driven by discovery. You prefer understanding the unknown rather than simply accepting what is presented to you."
        },

        {
            name: "THE RISK EXPLORER",

            score: scores.risk,

            description:
                "You are willing to step into uncertainty. You explore possibilities even when the outcome is not guaranteed."
        }

    ];

    profiles.sort((a, b) => b.score - a.score);

    const dominant = profiles[0];


    document.getElementById("profileTitle").textContent =
        dominant.name;

    document.getElementById("profileDescription").textContent =
        dominant.description;


    // Display metrics

    setMetric("risk", scores.risk);

    setMetric("curiosity", scores.curiosity);

    setMetric("control", scores.control);


    // Display decision history

    const history = document.getElementById("decisionHistory");

    history.innerHTML = "";

    decisions.forEach(decision => {

        const item = document.createElement("div");

        item.className = "decision-item";

        const stage = document.createElement("small");

        stage.textContent = decision.stage;

        const choice = document.createElement("p");

        choice.textContent = decision.choice;

        item.appendChild(stage);

        item.appendChild(choice);

        history.appendChild(item);

    });


    // Save report

    const report = {

        subject: "INVESTIGATOR_01",

        originalDecision,

        decisions,

        scores,

        dominantProfile: dominant.name

    };

    sessionStorage.setItem(
        "musKoraBehaviourReport",
        JSON.stringify(report)
    );

    sessionStorage.setItem("page13Completed", "true");

}


function setMetric(name, value) {

    document.getElementById(name + "Value").textContent =
        value + "%";

    setTimeout(() => {

        document.getElementById(name + "Bar").style.width =
            value + "%";

    }, 300);

}


// ==========================================
// 13. RESTART
// ==========================================

document.getElementById("restartBtn").addEventListener("click", () => {

    const confirmRestart = confirm(
        "Are you sure you want to restart the entire MUSKORA experiment?"
    );

    if (confirmRestart) {

        sessionStorage.clear();

        window.location.href = "page1.html";

    }

});