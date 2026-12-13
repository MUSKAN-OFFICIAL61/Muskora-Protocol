// =====================================
// MUSKORA - PAGE 02
// CLASSIFIED ACCESS
// =====================================


// HTML ELEMENTS

const accessForm = document.getElementById("accessForm");

const accessCode = document.getElementById("accessCode");

const verifyButton = document.getElementById("verifyButton");

const systemResponse = document.getElementById("systemResponse");


// DEMO ACCESS CODE

const validAccessCode = "MUSKORA-01";


// FORM SUBMISSION EVENT

accessForm.addEventListener("submit", function (event) {

    // Prevent page reload

    event.preventDefault();


    // Get entered access code

    const enteredCode = accessCode.value.trim();


    // Reset previous messages

    systemResponse.className = "system-response";


    // Check empty input

    if (enteredCode === "") {

        systemResponse.textContent = "ERROR: ACCESS CODE REQUIRED";

        systemResponse.classList.add("error");

        return;

    }


    // Disable button during verification

    verifyButton.disabled = true;

    verifyButton.querySelector("span").textContent = "VERIFYING...";

    systemResponse.textContent = "CHECKING SECURITY CREDENTIALS...";


    // Simulate verification process

    setTimeout(function () {


        // Check access code

        if (enteredCode === validAccessCode) {

            systemResponse.textContent = "ACCESS GRANTED. IDENTITY VERIFIED.";

            systemResponse.classList.add("success");


            // Save access status

            sessionStorage.setItem("file0Access", "granted");


            verifyButton.querySelector("span").textContent = "ACCESS GRANTED";


            // Move to Page 03

            setTimeout(function () {

                window.location.href = "page3.html";

            }, 1500);


        } else {

            systemResponse.textContent = "ACCESS DENIED. INVALID CREDENTIALS.";

            systemResponse.classList.add("error");


            verifyButton.disabled = false;

            verifyButton.querySelector("span").textContent = "VERIFY IDENTITY";

        }

    }, 1200);

});