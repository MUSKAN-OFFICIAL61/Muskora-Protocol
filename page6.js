// =================================
// MUSKORA - PAGE 06
// ROOM 09 INVESTIGATION
// =================================


// CHECK PREVIOUS CLUE

const previousClues = JSON.parse(
    sessionStorage.getItem("file0Clues") || "[]"
);

if (!previousClues.includes("SIGNAL ORIGIN: ROOM 09")) {

    window.location.replace("page5.html");

}


// HTML ELEMENTS

const objectCards = document.querySelectorAll(".object-card");

const evidenceContent = document.getElementById("evidenceContent");

const investigationCount = document.getElementById("investigationCount");

const interactionMessage = document.getElementById("interactionMessage");

const nextButton = document.getElementById("nextButton");


// EVIDENCE DATABASE

const evidenceData = {

    desk: {

        title: "HANDWRITTEN NOTE",

        description:
            "A handwritten note was found under the desk. " +
            "It says: 'The investigation was never officially closed.'",

        message:
            "You discovered a handwritten investigation note."

    },

    computer: {

        title: "COMPUTER RECORD",

        description:
            "The workstation contains a partially recovered message: " +
            "'SYSTEM SHUTDOWN WAS INITIATED FROM INSIDE ROOM 09.'",

        message:
            "The computer reveals that the shutdown originated inside this room."

    },

    cabinet: {

        title: "CLASSIFIED DOCUMENT",

        description:
            "A damaged document contains the name of the original operator: " +
            "OPERATOR_09. The remaining information is corrupted.",

        message:
            "You found a classified document identifying OPERATOR_09."

    },

    wall: {

        title: "STRANGE MARKINGS",

        description:
            "Someone has written a message on the wall: " +
            "'DON'T TRUST THE SYSTEM LOGS.'",

        message:
            "You discovered a suspicious warning written on the wall."

    }

};


// GAME STATE

let discoveredEvidence = JSON.parse(

    sessionStorage.getItem("room09Evidence") || "[]"

);


// RESTORE PREVIOUS PROGRESS

function restoreEvidence() {

    discoveredEvidence.forEach(id => {

        const card = document.querySelector(
            `[data-object="${id}"]`
        );

        if (card) {

            card.classList.add("found");

        }

    });

    updateEvidence();

}

restoreEvidence();


// INVESTIGATE OBJECT

objectCards.forEach(card => {

    card.addEventListener("click", function() {

        const object = this.dataset.object;

        investigateObject(object, this);

    });

});


// INVESTIGATION FUNCTION

function investigateObject(object, card) {

    const evidence = evidenceData[object];

    if (!evidence) return;


    // CHECK DUPLICATE

    if (discoveredEvidence.includes(object)) {

        interactionMessage.textContent =
            "You have already investigated this object.";

        return;

    }


    // SAVE EVIDENCE

    discoveredEvidence.push(object);

    sessionStorage.setItem(

        "room09Evidence",

        JSON.stringify(discoveredEvidence)

    );


    // UPDATE CARD

    card.classList.add("found");


    // UPDATE MESSAGE

    interactionMessage.textContent = evidence.message;


    // UPDATE EVIDENCE PANEL

    updateEvidence();


}


// UPDATE EVIDENCE

function updateEvidence() {

    evidenceContent.innerHTML = "";


    if (discoveredEvidence.length === 0) {

        evidenceContent.innerHTML = `

            <p class="empty-evidence">

                No evidence collected.

                <br><br>

                Select an object to investigate.

            </p>

        `;

    }


    discoveredEvidence.forEach(id => {

        const evidence = evidenceData[id];

        const item = document.createElement("div");

        item.className = "evidence-item";

        const title = document.createElement("h4");

        title.textContent = evidence.title;

        const description = document.createElement("p");

        description.textContent = evidence.description;

        item.appendChild(title);

        item.appendChild(description);

        evidenceContent.appendChild(item);

    });


    // UPDATE COUNTER

    investigationCount.textContent =

        discoveredEvidence.length + " / 4 FOUND";


    // UNLOCK NEXT AREA

    if (discoveredEvidence.length === 4) {

        nextButton.disabled = false;

        interactionMessage.textContent =

            "ALL EVIDENCE COLLECTED. " +
            "NEW INVESTIGATION AREA UNLOCKED.";

        sessionStorage.setItem(

            "room09Completed",

            "true"

        );

    }

}


// NEXT PAGE

nextButton.addEventListener("click", function() {

    if (discoveredEvidence.length !== 4) return;

    interactionMessage.textContent =
        "PREPARING NEXT INVESTIGATION...";

    window.location.href = "page7.html";

});