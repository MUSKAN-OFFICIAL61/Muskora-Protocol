const commandInput = document.getElementById("commandInput");
const executeButton = document.getElementById("executeButton");
const terminalOutput = document.getElementById("terminalOutput");

function executeCommand() {

    const command = commandInput.value.trim().toLowerCase();

    if (command === "") {
        return;
    }

    terminalOutput.innerHTML += `<br><br>> ${command}`;

    if (command === "help") {
        terminalOutput.innerHTML += "<br>> AVAILABLE: help, status, scan";
    }
    else if (command === "status") {
        terminalOutput.innerHTML += "<br>> SYSTEM: ONLINE";
    }
    else if (command === "scan") {
        terminalOutput.innerHTML += "<br>> UNKNOWN FILE DETECTED...";
    }
    else {
        terminalOutput.innerHTML += "<br>> UNKNOWN COMMAND";
    }

    commandInput.value = "";
}

executeButton.addEventListener("click", executeCommand);

commandInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        executeCommand();
    }
});