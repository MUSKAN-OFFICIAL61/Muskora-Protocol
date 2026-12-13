// =====================================
// MUSKORA - PAGE 05
// ROOT TERMINAL
// =====================================


// HTML ELEMENTS

const commandForm = document.getElementById("commandForm");

const commandInput = document.getElementById("commandInput");

const terminalOutput = document.getElementById("terminalOutput");

const playerName = document.getElementById("playerName");


// PLAYER INFORMATION

const savedPlayer = JSON.parse(
    sessionStorage.getItem("file0Player") || "null"
);

if (!savedPlayer) {

    window.location.replace("page3.html");

}

else {

    playerName.textContent = savedPlayer.name;

}


// GAME STATE

let discoveredFiles = [];

let clues = [];

let completedObjectives = [];


// RESTORE PROGRESS

function restoreProgress() {

    discoveredFiles = JSON.parse(
        sessionStorage.getItem("file0Files") || "[]"
    );

    clues = JSON.parse(
        sessionStorage.getItem("file0Clues") || "[]"
    );

    completedObjectives = JSON.parse(
        sessionStorage.getItem("file0Objectives") || "[]"
    );

    updateProgress();

}

restoreProgress();


// TERMINAL OUTPUT FUNCTION

function printMessage(message, type = "") {

    const line = document.createElement("div");

    line.className = "terminal-line " + type;

    line.textContent = message;

    terminalOutput.appendChild(line);

    terminalOutput.scrollTop = terminalOutput.scrollHeight;

}


// SAVE PROGRESS

function saveProgress() {

    sessionStorage.setItem(
        "file0Files",
        JSON.stringify(discoveredFiles)
    );

    sessionStorage.setItem(
        "file0Clues",
        JSON.stringify(clues)
    );

    sessionStorage.setItem(
        "file0Objectives",
        JSON.stringify(completedObjectives)
    );

}


// UPDATE OBJECTIVES

function completeObjective(number) {

    if (!completedObjectives.includes(number)) {

        completedObjectives.push(number);

        saveProgress();

        updateProgress();

    }

}


// PROGRESS DISPLAY

function updateProgress() {

    const total = 3;

    const completed = completedObjectives.length;

    const percentage = Math.round((completed / total) * 100);

    document.getElementById("progressText").textContent =
        `${completed} / ${total} COMPLETED`;

    document.getElementById("progressPercent").textContent =
        percentage + "%";

    document.getElementById("progressFill").style.width =
        percentage + "%";


    for (let i = 1; i <= total; i++) {

        const item = document.getElementById("objective" + i);

        const status = item.querySelector(".task-status");

        if (completedObjectives.includes(i)) {

            item.classList.add("completed");

            item.classList.remove("active");

            status.textContent = "COMPLETE";

        }

        else if (i === completed + 1) {

            item.classList.add("active");

            status.textContent = "ACTIVE";

        }

    }


    updateClues();

}


// UPDATE CLUES

function updateClues() {

    const clueBox = document.getElementById("clueBox");

    if (clues.length === 0) {

        clueBox.innerHTML = `
            <span class="clue-icon">?</span>
            <p>No clues discovered yet.</p>
        `;

        return;

    }

    clueBox.innerHTML = "";

    clues.forEach(function (clue) {

        const clueElement = document.createElement("p");

        clueElement.textContent = "▣ " + clue;

        clueElement.style.color = "var(--cyan)";

        clueBox.appendChild(clueElement);

    });

}


// HELP COMMAND

function showHelp() {

    printMessage("AVAILABLE COMMANDS:", "success-line");

    printMessage("help              - Show available commands");

    printMessage("status            - Check system status");

    printMessage("ls                - List available files");

    printMessage("scan              - Scan system records");

    printMessage("open signal.log   - Open signal record");

    printMessage("read signal.log   - Read signal record");

    printMessage("hint              - Get investigation hint");

    printMessage("clear             - Clear terminal");

    printMessage("enter room 09     - Enter ROOM 09");

}


// STATUS COMMAND

function showStatus() {

    printMessage("SYSTEM STATUS: ONLINE", "success-line");

    printMessage("CONNECTION: ESTABLISHED");

    printMessage("MISSION: THE UNKNOWN SIGNAL");

    printMessage("FILES DISCOVERED: " + discoveredFiles.length);

    printMessage("CLUES FOUND: " + clues.length);

}


// LIST FILES

function listFiles() {

    printMessage("SCANNING ROOT DIRECTORY...");

    printMessage("AVAILABLE FILES:", "success-line");

    printMessage("system.log");

    printMessage("signal.log");

    printMessage("archive.dat");

    completeObjective(1);

}


// SCAN SYSTEM

function scanSystem() {

    printMessage("INITIALIZING SYSTEM SCAN...");

    printMessage("3 RECORDS DETECTED.", "success-line");

    printMessage("ANOMALOUS SIGNAL DETECTED IN signal.log");

    printMessage("RECOMMENDATION: OPEN signal.log");

    completeObjective(2);

}


// OPEN FILE

function openFile() {

    if (!discoveredFiles.includes("signal.log")) {

        discoveredFiles.push("signal.log");

        saveProgress();
 updateMissionGuide();
    }

    printMessage("OPENING signal.log...", "success-line");

    printMessage("--------------------------------");

    printMessage("FILE NAME: signal.log");

    printMessage("TYPE: SIGNAL RECORD");

    printMessage("STATUS: ENCRYPTED");

    printMessage("ACCESS: PARTIAL");

    printMessage("--------------------------------");

    printMessage("TYPE 'read signal.log' TO EXAMINE CONTENT.");

}


// READ FILE

function readFile() {

    if (!discoveredFiles.includes("signal.log")) {

        printMessage("ERROR: FILE NOT OPENED.", "error-line");

        printMessage("USE 'open signal.log' FIRST.");

        return;

    }


    if (!clues.includes("SIGNAL ORIGIN: ROOM 09")) {

        clues.push("SIGNAL ORIGIN: ROOM 09");

        saveProgress();

        completeObjective(3);

        printMessage("DECODING FILE CONTENT...", "success-line");

        printMessage("--------------------------------");

        printMessage("RECOVERED MESSAGE:");

        printMessage('"The signal did not originate outside."');

        printMessage('"It came from inside ROOM 09."');

        printMessage("--------------------------------");

        printMessage("NEW CLUE DISCOVERED: ROOM 09", "success-line");

        printMessage("INVESTIGATION RECORD UPDATED.");

        updateClues();
        updateMissionGuide();

    }

    else {

        printMessage("FILE ALREADY EXAMINED.");

        printMessage("CLUE: SIGNAL ORIGIN - ROOM 09");

    }

}


// HINT COMMAND

function showHint() {

    if (!completedObjectives.includes(1)) {

        printMessage("HINT: START BY LISTING THE SYSTEM FILES.");

    }

    else if (!completedObjectives.includes(2)) {

        printMessage("HINT: INVESTIGATE THE SYSTEM FOR ANOMALIES.");

    }

    else if (!completedObjectives.includes(3)) {

        printMessage("HINT: OPEN signal.log AND READ ITS CONTENT.");

    }

    else {

        printMessage("HINT: TYPE 'enter room 09' TO ACCESS THE NEXT INVESTIGATION AREA.");

    }

}


// CLEAR TERMINAL

function clearTerminal() {

    terminalOutput.innerHTML = "";

    printMessage("TERMINAL CLEARED.");

    printMessage("TYPE 'help' FOR COMMANDS.");

}


// ENTER ROOM 09 COMMAND

function enterRoom09() {

    if (completedObjectives.includes(3)) {

        printMessage("ACCESS GRANTED: ROOM 09 UNLOCKED", "success-line");

        printMessage("REDIRECTING TO ROOM 09...");

        setTimeout(function () {

            window.location.href = "page6.html";

        }, 1500);

    }

    else {

        printMessage(
            "ACCESS DENIED: COMPLETE PREVIOUS OBJECTIVES FIRST.",
            "error-line"
        );

    }

}


// COMMAND PROCESSOR

function executeCommand(command) {

    const input = command.trim().toLowerCase();

    if (!input) return;


    printMessage("ROOT > " + input, "command-line");


    switch (input) {

        case "help":

            showHelp();

            break;


        case "status":

            showStatus();

            break;


        case "ls":

            listFiles();

            break;


        case "scan":

            scanSystem();

            break;


        case "open signal.log":

            openFile();

            break;


        case "read signal.log":

            readFile();

            break;


        case "hint":

            showHint();

            break;


        case "clear":

            clearTerminal();

            break;


        case "enter room 09":

            enterRoom09();

            break;


        default:

            printMessage(
                "UNKNOWN COMMAND: " + input,
                "error-line"
            );

            printMessage("TYPE 'help' TO VIEW AVAILABLE COMMANDS.");

    }

}


// FORM SUBMISSION

commandForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const command = commandInput.value;

    executeCommand(command);

    commandInput.value = "";

    commandInput.focus();

});


// INITIAL FOCUS

commandInput.focus();


function updateMissionGuide() {

    const guide = document.getElementById("missionGuideText");

    if (!completedObjectives.includes(1)) {

        guide.innerHTML =
            'Type <code>ls</code> to access system records.';

    }

    else if (!completedObjectives.includes(2)) {

        guide.innerHTML =
            'Type <code>scan</code> to locate suspicious files.';

    }

    else if (!discoveredFiles.includes("signal.log")) {

        guide.innerHTML =
            'Type <code>open signal.log</code> to inspect the suspicious file.';

    }

    else if (!completedObjectives.includes(3)) {

        guide.innerHTML =
            'Type <code>read signal.log</code> to discover the first clue.';

    }

    else {

        guide.innerHTML =
            'ACCESS UNLOCKED! Type <code>enter room 09</code> to continue.';

    }

}