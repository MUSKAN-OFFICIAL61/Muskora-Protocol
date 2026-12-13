/* =================================
   PAGE 01 - JAVASCRIPT
================================= */

const startButton = document.getElementById("startButton");

startButton.addEventListener("click", function () {

    startButton.disabled = true;

    startButton.textContent = "INITIALIZING...";

    setTimeout(function () {

        window.location.href = "page2.html";

    }, 1200);

});


