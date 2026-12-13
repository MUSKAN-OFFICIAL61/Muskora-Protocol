// =====================================
// MUSKORA - PAGE 12
// THE FINAL DECISION
// =====================================


// CHECK PREVIOUS PAGE

if (sessionStorage.getItem("page11Completed") !== "true") {

    window.location.href = "page11.html";

}


// ELEMENTS

const choiceButtons = document.querySelectorAll(".choice-btn");

const confirmationPanel =
    document.getElementById("confirmationPanel");

const confirmationTitle =
    document.getElementById("confirmationTitle");

const confirmationText =
    document.getElementById("confirmationText");

const cancelBtn =
    document.getElementById("cancelBtn");

const confirmBtn =
    document.getElementById("confirmBtn");

const decisionPanel =
    document.querySelector(".decision-panel");

const completionPanel =
    document.getElementById("completionPanel");

const finalChoice =
    document.getElementById("finalChoice");

const continueBtn =
    document.getElementById("continueBtn");


// SELECTED DECISION

let selectedDecision = null;


// DECISION INFORMATION

const decisions = {

    destroy: {

        title: "DESTROY THE ARCHIVE?",

        message:
            "You are about to permanently erase MUSKORA and every memory stored inside it. This action cannot be reversed.",

        display: "DESTROY"

    },


    preserve: {

        title: "PRESERVE THE ARCHIVE?",

        message:
            "You are about to preserve MUSKORA inside permanent containment. The archive will survive, but remain isolated from the external network.",

        display: "PRESERVE"

    },


    release: {

        title: "RELEASE THE ARCHIVE?",

        message:
            "You are about to release MUSKORA into the external network. Once released, it may become impossible to contain.",

        display: "RELEASE"

    }

};


// SELECT ACTION

choiceButtons.forEach(button => {

    button.addEventListener("click", () => {

        selectedDecision = button.dataset.choice;

        const decision = decisions[selectedDecision];


        confirmationTitle.textContent =
            decision.title;

        confirmationText.textContent =
            decision.message;


        confirmationPanel.classList.remove("hidden");

        confirmationPanel.scrollIntoView({

            behavior: "smooth",

            block: "center"

        });

    });

});


// CANCEL ACTION

cancelBtn.addEventListener("click", () => {

    selectedDecision = null;

    confirmationPanel.classList.add("hidden");

});


// CONFIRM ACTION

confirmBtn.addEventListener("click", () => {

    if (!selectedDecision) {

        return;

    }


    // SAVE FINAL DECISION

    sessionStorage.setItem(
        "finalDecision",
        selectedDecision
    );


    sessionStorage.setItem(
        "page12Completed",
        "true"
    );


    // DISPLAY RESULT

    finalChoice.textContent =
        `> SELECTED ACTION: ${decisions[selectedDecision].display}`;


    // HIDE DECISION SCREEN

    decisionPanel.classList.add("hidden");


    // SHOW COMPLETION

    completionPanel.classList.remove("hidden");


    completionPanel.scrollIntoView({

        behavior: "smooth",

        block: "center"

    });

});


// GO TO FINAL ENDING

continueBtn.addEventListener("click", () => {

    window.location.href = "page13.html";

});
