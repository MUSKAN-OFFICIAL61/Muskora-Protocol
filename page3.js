const playerId = document.getElementById("playerId");

const accessId = localStorage.getItem("accessId");

if (accessId) {
    playerId.textContent = accessId;
}

// PLAYER ACCESS ID

const playerId = document.getElementById("playerId");
const accessId = localStorage.getItem("accessId");

if (accessId) {
    playerId.textContent = accessId;
}


// SYSTEM MODULES

const modules = {
    terminal: "page4.html",
    files: "FILES MODULE",
    cameras: "CAMERA MODULE",
    logs: "SYSTEM LOGS",
    database: "DATABASE",
    network: "NETWORK MODULE"
};


// TERMINAL BUTTON

document.getElementById("terminal").addEventListener("click", function () {
    window.location.href = modules.terminal;
});


// OTHER MODULES

const moduleNames = ["files", "cameras", "logs", "database", "network"];

moduleNames.forEach(function (module) {

    document.getElementById(module).addEventListener("click", function () {

        alert(
            modules[module] + "\n\nMODULE ACCESS RESTRICTED.\nINVESTIGATION REQUIRED."
        );

    });

});
const terminalButton = document.getElementById("terminal");

terminalButton.addEventListener("click", function() {
    window.location.href = "page4.html";
});