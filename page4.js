// =====================================
// MUSKORA - PAGE 04
// MISSION BRIEFING
// =====================================


// HTML ELEMENTS

const beginMission = document.getElementById("beginMission");

const missionMessage = document.getElementById("missionMessage");


// CHECK PLAYER ACCESS

if (sessionStorage.getItem("file0Access") !== "granted") {

    window.location.replace("page2.html");

}


// CHECK PLAYER IDENTITY

const savedPlayer = sessionStorage.getItem("file0Player");

if (!savedPlayer) {

    window.location.replace("page3.html");

}


// BEGIN INVESTIGATION EVENT

beginMission.addEventListener("click", function () {


    // Prevent multiple clicks

    beginMission.disabled = true;


    // Update button

    beginMission.querySelector("span:first-child").textContent =
        "INITIALIZING INVESTIGATION...";


    // Update message

    missionMessage.textContent =
        "CONNECTING TO ROOT TERMINAL...";


    // Save mission status

    sessionStorage.setItem("file0Mission", "started");


    // Navigate to terminal

    setTimeout(function () {

        window.location.href = "page5.html";

    }, 1500);


});