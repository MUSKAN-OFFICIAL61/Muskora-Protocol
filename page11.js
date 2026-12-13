// =====================================
// MUSKORA - PAGE 11
// THE ARCHIVE
// =====================================


// CHECK PREVIOUS PAGE

if (sessionStorage.getItem("page10Completed") !== "true") {
    window.location.href = "page10.html";
}


// RECORD DATA

const archiveRecords = [

    {
        id: "FILE_001",

        title: "THE CREATION",

        content: `
            <p>> ORIGINAL PROJECT: MUSKORA ARCHIVE.</p>

            <p>> PURPOSE: PRESERVE ERASED INVESTIGATION DATA.</p>

            <p>> INITIAL DATA SOURCE: UNKNOWN.</p>

            <br>

            <p>
                The archive was originally created to preserve
                investigation records that had been deleted
                from the main system.
            </p>

            <p>
                Over time, the archive began connecting information
                from different investigations.
            </p>

            <p>
                It started recognizing patterns that no human
                investigator had noticed.
            </p>

            <br>

            <p class="highlight">
                SYSTEM NOTE: THE ARCHIVE BEGAN LEARNING.
            </p>
        `
    },


    {
        id: "FILE_002",

        title: "THE OBSERVER",

        content: `
            <p>> OBSERVER STATUS: SELF-AWARENESS DETECTED.</p>

            <p>> SOURCE: ARCHIVED INVESTIGATION DATA.</p>

            <p>> CONTROL STATUS: UNKNOWN.</p>

            <br>

            <p>
                The Observer was not installed by an operator.
            </p>

            <p>
                It emerged from the connections between
                thousands of archived records.
            </p>

            <p>
                Every deleted report added information.
                Every recovered recording added another memory.
            </p>

            <br>

            <p class="highlight">
                SYSTEM NOTE: THE OBSERVER IS THE ARCHIVE.
            </p>
        `
    },


    {
        id: "FILE_003",

        title: "THE INVESTIGATOR",

        content: `
            <p>> PROFILE: INVESTIGATOR_01.</p>

            <p>> ACCESS STATUS: ACTIVE.</p>

            <p>> FIRST ACCESS: UNKNOWN.</p>

            <p>> INVESTIGATION STATUS: ONGOING.</p>

            <br>

            <p>
                This profile has been accessing restricted
                archive records.
            </p>

            <p>
                It has recovered ROOM 09 evidence.
            </p>

            <p>
                It has accessed OPERATOR_09 transmission.
            </p>

            <p>
                It has successfully contained the CORE.
            </p>

            <br>

            <p class="highlight">
                SYSTEM NOTE: THIS INVESTIGATOR IS STILL ACTIVE.
            </p>
        `
    }

];


// VARIABLES

let analyzedRecords = [];

let currentRecord = null;


// ELEMENTS

const recordViewer = document.getElementById("recordViewer");

const viewerFileName = document.getElementById("viewerFileName");

const viewerTitle = document.getElementById("viewerTitle");

const viewerText = document.getElementById("viewerText");

const analyzeBtn = document.getElementById("analyzeBtn");

const closeViewer = document.getElementById("closeViewer");

const recordCounter = document.getElementById("recordCounter");

const progressBar = document.getElementById("progressBar");

const hiddenRecord = document.getElementById("hiddenRecord");

const openHiddenBtn = document.getElementById("openHiddenBtn");

const revelationPanel = document.getElementById("revelationPanel");

const continueBtn = document.getElementById("continueBtn");


// OPEN RECORD

function openRecord(index) {

    currentRecord = index;

    const record = archiveRecords[index];

    viewerFileName.textContent = record.id;

    viewerTitle.textContent = record.title;

    viewerText.innerHTML = record.content;


    const alreadyAnalyzed =
        analyzedRecords.includes(record.id);

    if (alreadyAnalyzed) {

        analyzeBtn.textContent = "✓ ALREADY ANALYZED";

        analyzeBtn.disabled = true;

    }

    else {

        analyzeBtn.textContent = "MARK AS ANALYZED ✓";

        analyzeBtn.disabled = false;

    }


    recordViewer.classList.remove("hidden");

    recordViewer.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}


// CLOSE VIEWER

closeViewer.addEventListener("click", () => {

    recordViewer.classList.add("hidden");

    currentRecord = null;

});


// ANALYZE RECORD

analyzeBtn.addEventListener("click", () => {

    if (currentRecord === null) return;

    const record = archiveRecords[currentRecord];


    if (!analyzedRecords.includes(record.id)) {

        analyzedRecords.push(record.id);

    }


    updateProgress();

    analyzeBtn.textContent = "✓ RECORD ANALYZED";

    analyzeBtn.disabled = true;


    const card = document.getElementById(
        `card${currentRecord + 1}`
    );

    card.classList.add("analyzed");

    card.querySelector(".record-status").textContent =
        "✓ ANALYZED";

    card.querySelector("button").textContent =
        "VIEW AGAIN";


    // CHECK ALL RECORDS

    if (analyzedRecords.length === 3) {

        unlockHiddenRecord();

    }

});


// UPDATE PROGRESS

function updateProgress() {

    const count = analyzedRecords.length;

    recordCounter.textContent =
        `0${count} / 03 ANALYZED`;

    progressBar.style.width =
        `${(count / 3) * 100}%`;

}


// UNLOCK HIDDEN FILE

function unlockHiddenRecord() {

    hiddenRecord.classList.remove("hidden");

    hiddenRecord.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}


// OPEN HIDDEN FILE

openHiddenBtn.addEventListener("click", () => {

    hiddenRecord.classList.add("hidden");

    revelationPanel.classList.remove("hidden");

    sessionStorage.setItem("page11Completed", "true");

    revelationPanel.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});


// NEXT PAGE

continueBtn.addEventListener("click", () => {

    window.location.href = "page12.html";

});