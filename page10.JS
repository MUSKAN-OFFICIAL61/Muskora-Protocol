// =====================================
// MUSKORA - PAGE 10
// THE UNKNOWN SIGNAL
// =====================================


// CHECK PREVIOUS PAGE

if (sessionStorage.getItem("page9Completed") !== "true") {

    window.location.href = "page9.html";

}


// RECORD DATA

const records = [

    {
        id: "REC-03",

        time: "03:15:00",

        text: "OPERATOR_09 INITIATED SYSTEM SHUTDOWN.",

        order: 3
    },

    {
        id: "REC-01",

        time: "03:09:00",

        text: "OBSERVER PROCESS WAS INITIALIZED.",

        order: 1
    },

    {
        id: "REC-02",

        time: "03:12:00",

        text: "INVESTIGATION RECORDS WERE COPIED INTO THE ARCHIVE.",

        order: 2
    }

];


// VARIABLES

let selectedRecords = [];


// ELEMENTS

const recordsList = document.getElementById("recordsList");

const selectedRecordsContainer =
    document.getElementById("selectedRecords");

const orderCount = document.getElementById("orderCount");

const verifyBtn = document.getElementById("verifyBtn");

const resetBtn = document.getElementById("resetBtn");

const feedback = document.getElementById("feedback");

const feedbackTitle = document.getElementById("feedbackTitle");

const feedbackText = document.getElementById("feedbackText");

const puzzlePanel = document.querySelector(".puzzle-panel");

const decodedPanel = document.getElementById("decodedPanel");

const continueBtn = document.getElementById("continueBtn");


// DISPLAY RECORDS

function displayRecords() {

    recordsList.innerHTML = "";

    records.forEach(record => {

        const card = document.createElement("div");

        card.className = "record-card";

        card.id = record.id;

        card.innerHTML = `

            <div class="record-id">
                [${record.id}]
            </div>

            <div class="record-details">

                <div class="record-time">
                    TIMESTAMP: ${record.time}
                </div>

                <div class="record-text">
                    ${record.text}
                </div>

            </div>

            <button class="select-record">
                ADD TO TIMELINE
            </button>

        `;


        const button = card.querySelector(".select-record");

        button.addEventListener("click", () => {

            addRecord(record);

        });


        recordsList.appendChild(card);

    });

}


// ADD RECORD

function addRecord(record) {

    if (selectedRecords.length >= 3) {

        showFeedback(
            "TIMELINE FULL",
            "You have already selected all three records. Remove one if you want to change the order.",
            true
        );

        return;

    }


    const alreadySelected = selectedRecords.some(
        item => item.id === record.id
    );


    if (alreadySelected) {

        return;

    }


    selectedRecords.push(record);

    updateTimeline();

    hideFeedback();

}


// UPDATE TIMELINE

function updateTimeline() {

    selectedRecordsContainer.innerHTML = "";

    orderCount.textContent =
        `${selectedRecords.length} / 3`;


    if (selectedRecords.length === 0) {

        selectedRecordsContainer.innerHTML = `

            <div class="empty-message">
                Select records in chronological order.
            </div>

        `;

    }


    selectedRecords.forEach((record, index) => {

        const card = document.createElement("div");

        card.className = "selected-card";

        card.innerHTML = `

            <div class="selected-position">
                0${index + 1}
            </div>

            <div class="selected-info">

                <strong>${record.id} — ${record.time}</strong>

                <p>${record.text}</p>

            </div>

            <button class="remove-record">
                ×
            </button>

        `;


        const removeBtn = card.querySelector(".remove-record");

        removeBtn.addEventListener("click", () => {

            removeRecord(record.id);

        });


        selectedRecordsContainer.appendChild(card);

    });


    // UPDATE SOURCE RECORD BUTTONS

    records.forEach(record => {

        const card = document.getElementById(record.id);

        const button = card.querySelector(".select-record");

        const used = selectedRecords.some(
            item => item.id === record.id
        );


        card.classList.toggle("used", used);

        button.textContent = used ? "ADDED" : "ADD TO TIMELINE";

    });

}


// REMOVE RECORD

function removeRecord(id) {

    selectedRecords = selectedRecords.filter(
        record => record.id !== id
    );

    updateTimeline();

    hideFeedback();

}


// RESET

resetBtn.addEventListener("click", () => {

    selectedRecords = [];

    updateTimeline();

    hideFeedback();

});


// VERIFY TIMELINE

verifyBtn.addEventListener("click", () => {

    if (selectedRecords.length !== 3) {

        showFeedback(

            "INCOMPLETE TIMELINE",

            "You need to select all three records before decoding the transmission.",

            true

        );

        return;

    }


    const correctOrder = [...selectedRecords].sort(
        (a, b) => a.order - b.order
    );


    const isCorrect = selectedRecords.every(
        (record, index) => record.id === correctOrder[index].id
    );


    if (isCorrect) {

        showFeedback(

            "✓ TIMELINE VERIFIED",

            "All records are in chronological order. The unknown transmission is ready to decrypt.",

            false

        );


        setTimeout(() => {

            completePuzzle();

        }, 1200);

    }

    else {

        showFeedback(

            "✕ TIMELINE MISMATCH",

            "The records are not in chronological order. Check their timestamps carefully. Arrange them from the earliest time to the latest time.",

            true

        );

    }

});


// SHOW FEEDBACK

function showFeedback(title, message, error) {

    feedback.classList.remove("hidden");

    feedback.classList.toggle("error", error);

    feedbackTitle.textContent = title;

    feedbackText.textContent = message;

}


// HIDE FEEDBACK

function hideFeedback() {

    feedback.classList.add("hidden");

}


// COMPLETE PUZZLE

function completePuzzle() {

    puzzlePanel.classList.add("hidden");

    decodedPanel.classList.remove("hidden");

    sessionStorage.setItem("page10Completed", "true");

}


// NEXT PAGE

continueBtn.addEventListener("click", () => {

    window.location.href = "page11.html";

});


// INITIALIZE

displayRecords();

updateTimeline();
