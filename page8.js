// =====================================
// MUSKORA - PAGE 08
// THE LAST TRANSMISSION
// =====================================


// 1. CHECK PREVIOUS PAGE

if (
    sessionStorage.getItem("page7Completed") !== "true"
) {

    window.location.replace("page7.html");

}


// 2. HTML ELEMENTS

const operatorCode =
    document.getElementById("operatorCode");

const decryptButton =
    document.getElementById("decryptButton");

const terminalFeedback =
    document.getElementById("terminalFeedback");

const terminalSection =
    document.querySelector(".terminal-section");

const transmissionResult =
    document.getElementById("transmissionResult");

const transmissionText =
    document.getElementById("transmissionText");

const continueButton =
    document.getElementById("continueButton");


// 3. CORRECT OPERATOR CODE

const correctCode = "OPERATOR_09";


// 4. TRANSMISSION MESSAGE

const secretMessage =

`"If you are hearing this message,
then the archive survived.

My name is OPERATOR_09.

I did not shut down the system
because I wanted to erase the investigation.

I shut it down because something
inside the system was watching us.

The logs were already compromised.

Every investigation record was being altered.

I had to stop it before it reached the outside world.

But I made one mistake.

I left the original access key behind.

If you have found this transmission,
do not restart the system.

Whatever you do...

DO NOT OPEN THE CORE."`;


// 5. RESTORE PREVIOUS PROGRESS

const archiveUnlocked =
    sessionStorage.getItem("page8Unlocked") === "true";


if (archiveUnlocked) {

    showTransmission();

}


// 6. DECRYPT FUNCTION

function decryptArchive() {

    if (archiveUnlocked) return;


    const enteredCode =
        operatorCode.value.trim().toUpperCase();


    // EMPTY INPUT

    if (enteredCode === "") {

        showError(
            "ERROR: ENTER AN OPERATOR IDENTIFICATION CODE."
        );

        return;

    }


    // WRONG CODE

    if (enteredCode !== correctCode) {

        showError(
            "ACCESS DENIED. INVALID OPERATOR IDENTIFICATION. CHECK THE CLASSIFIED DOCUMENT AGAIN."
        );

        operatorCode.value = "";

        operatorCode.focus();

        return;

    }


    // CORRECT CODE

    terminalFeedback.className = "success";

    terminalFeedback.textContent =
        "IDENTITY VERIFIED. DECRYPTING ARCHIVE...";


    decryptButton.disabled = true;


    operatorCode.disabled = true;


    // SAVE PROGRESS

    sessionStorage.setItem(
        "page8Unlocked",
        "true"
    );


    setTimeout(() => {

        showTransmission();

    }, 1800);

}


// 7. ERROR FUNCTION

function showError(message) {

    terminalFeedback.className = "error";

    terminalFeedback.textContent = message;

}


// 8. SHOW TRANSMISSION

function showTransmission() {

    terminalSection.style.display = "none";


    document.querySelector(".objective-panel").style.display =
        "none";


    document.querySelector(".archive-section").style.display =
        "none";


    transmissionResult.classList.add("active");


    transmissionText.textContent = secretMessage;


    sessionStorage.setItem(
        "page8Unlocked",
        "true"
    );


}


// 9. BUTTON CLICK

decryptButton.addEventListener(
    "click",
    decryptArchive
);


// 10. ENTER KEY SUPPORT

operatorCode.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        decryptArchive();

    }

});


// 11. NEXT PAGE

continueButton.addEventListener("click", function() {

    if (
        sessionStorage.getItem("page8Unlocked") !== "true"
    ) {

        return;

    }


    window.location.href = "page9.html";

});