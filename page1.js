/* =================================
   PAGE 01 - JAVASCRIPT
================================= */

const startButton = document.getElementById("startButton");


// START BUTTON EVENT

startButton.addEventListener("click", function () {

    // Prevent multiple clicks

    startButton.disabled = true;

    // Change button text

    startButton.innerHTML = "INITIALIZING...";


    // Wait for initialization

    setTimeout(function () {

        startButton.innerHTML = "ACCESS REQUESTED";

        startButton.style.borderColor = "#ff3b4e";

        startButton.style.color = "#ff3b4e";

        console.log("FILE_0 SYSTEM INITIALIZED");

    }, 1500);

});