// =====================================
// MUSKORA - PAGE 03
// PLAYER IDENTITY
// =====================================

if (sessionStorage.getItem("file0Access") !== "granted") {
    window.location.replace("page2.html");
}
// HTML ELEMENTS

const identityForm = document.getElementById("identityForm");

const playerName = document.getElementById("playerName");

const playerCode = document.getElementById("playerCode");

const identityButton = document.getElementById("identityButton");

const identityResponse = document.getElementById("identityResponse");


// GENERATE UNIQUE CODENAME

function generateCodename() {

    const randomNumber = Math.floor(1000 + Math.random() * 9000);

    return "SUBJECT-" + randomNumber;

}


// UPDATE CODENAME

playerCode.value = generateCodename();


// FORM SUBMISSION

identityForm.addEventListener("submit", function (event) {

    // Prevent page reload

    event.preventDefault();


    // Get player details

    const name = playerName.value.trim();

    const codename = playerCode.value;


    // Reset response

    identityResponse.className = "identity-response";


    // Validate name

    if (name.length < 3) {

        identityResponse.textContent =
            "ERROR: NAME MUST CONTAIN AT LEAST 3 CHARACTERS.";

        identityResponse.classList.add("error");

        return;

    }


    // Disable button

    identityButton.disabled = true;

    identityButton.querySelector("span:first-child").textContent =
        "REGISTERING PERSONNEL...";


    identityResponse.textContent =
        "CREATING PERSONNEL RECORD...";


    // Simulate registration

    setTimeout(function () {


        // Save player information

        const playerData = {

            name: name,

            codename: codename,

            registeredAt: new Date().toISOString()

        };


        sessionStorage.setItem(
            "file0Player",
            JSON.stringify(playerData)
        );


        // Save identity status

        sessionStorage.setItem("file0Identity", "registered");


        // Success response

        identityResponse.textContent =
            "IDENTITY SUCCESSFULLY REGISTERED.";

        identityResponse.classList.add("success");


        identityButton.querySelector("span:first-child").textContent =
            "IDENTITY CONFIRMED";


        // Next page navigation

        setTimeout(function () {

            window.location.href = "page4.html";

        }, 1500);


    }, 1500);

});