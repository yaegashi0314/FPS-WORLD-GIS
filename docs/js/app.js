
/* ==========================================
   FPS WORLD GIS
   Application Settings
========================================== */


/* ==========================================
   GAME SETTINGS
========================================== */

const gameNames = {

    valorant: "VALORANT",

    cs2: "Counter-Strike 2",

    apex: "Apex Legends",

    overwatch: "Overwatch 2",

    r6: "Rainbow Six Siege",

    cod: "Call of Duty"

};


/* ==========================================
   PLATFORM SETTINGS
========================================== */

const gamePlatforms = {

    valorant: ["PC"],

    cs2: ["PC"],

    apex: ["PC"],

    overwatch: ["PC"],

    r6: ["PC"],

    cod: ["PC"]

};


/* ==========================================
   HTML ELEMENTS
========================================== */

const gameSelect =
    document.getElementById("gameSelect");

const platformSelect =
    document.getElementById("platformSelect");

const analysisSelect =
    document.getElementById("analysisSelect");

const searchButton =
    document.getElementById("searchButton");

const analysisResult =
    document.getElementById("analysisResult");


/* ==========================================
   INITIAL SETTINGS
========================================== */

let currentGame = "valorant";

let currentPlatform = "PC";

let currentAnalysis = "players";


/* ==========================================
   GAME CHANGE
========================================== */

function updatePlatformOptions() {

    const game = gameSelect.value;

    const platforms =
        gamePlatforms[game] || ["PC"];

    platformSelect.innerHTML = "";

    platforms.forEach(platform => {

        const option =
            document.createElement("option");

        option.value = platform;

        option.textContent = platform;

        platformSelect.appendChild(option);

    });

    currentPlatform = platformSelect.value;

}


/* ==========================================
   ANALYSIS NAME
========================================== */

function getAnalysisName(analysis) {

    const names = {

        players: "PLAYER DISTRIBUTION",

        teams: "PRO TEAM DISTRIBUTION",

        ranking: "COUNTRY RANKING",

        continent: "CONTINENT COMPARISON"

    };

    return names[analysis] || analysis;

}


/* ==========================================
   GAME NAME
========================================== */

function getSelectedGameName() {

    return gameNames[currentGame] || currentGame;

}


/* ==========================================
   RESULT DISPLAY
========================================== */

function showAnalysisResult() {

    if (!analysisResult) {
        return;
    }

    analysisResult.innerHTML = "";

    const heading =
        document.createElement("h3");

    heading.textContent = "ANALYSIS RESULT";

    const gameText =
        document.createElement("p");

    gameText.textContent =
        "GAME: " + getSelectedGameName();

    const platformText =
        document.createElement("p");

    platformText.textContent =
        "PLATFORM: " + currentPlatform;

    const analysisText =
        document.createElement("p");

    analysisText.textContent =
        "ANALYSIS: " +
        getAnalysisName(currentAnalysis);

    analysisResult.appendChild(heading);

    analysisResult.appendChild(gameText);

    analysisResult.appendChild(platformText);

    analysisResult.appendChild(analysisText);

}


/* ==========================================
   MAP HEADING
========================================== */

function updateMapHeading(title, subtitle, label) {

    const mapTitle =
        document.getElementById("mapTitle");

    const mapSubtitle =
        document.getElementById("mapSubtitle");

    const mapLabel =
        document.getElementById("mapLabel");

    if (mapTitle) {
        mapTitle.textContent = title;
    }

    if (mapSubtitle) {
        mapSubtitle.textContent = subtitle;
    }

    if (mapLabel) {
        mapLabel.textContent = label;
    }

}


/* ==========================================
   RESET MAP DISPLAY
========================================== */

function resetMapDisplay() {

    if (typeof hidePlayerDistribution === "function") {

        hidePlayerDistribution();

    }

    if (typeof clearTeamMarkers === "function") {

        clearTeamMarkers();

    }

    const countryInfo =
        document.getElementById("countryInfo");

    if (countryInfo) {
        countryInfo.hidden = true;
    }

}


/* ==========================================
   START ANALYSIS
========================================== */

function startAnalysis() {

    currentGame = gameSelect.value;

    currentPlatform = platformSelect.value;

    currentAnalysis = analysisSelect.value;


    console.log("================================");

    console.log("FPS WORLD GIS");

    console.log("GAME:", currentGame);

    console.log("PLATFORM:", currentPlatform);

    console.log("ANALYSIS:", currentAnalysis);

    console.log("================================");


    resetMapDisplay();


    /* ======================================
       PLAYER DISTRIBUTION
    ====================================== */

    if (currentAnalysis === "players") {

        if (typeof showPlayerDistribution === "function") {

            showPlayerDistribution(currentGame);

        }

        updateMapHeading(
            "PLAYER DISTRIBUTION",
            "GLOBAL PC PLAYER DISTRIBUTION",
            "PLAYER VIEW"
        );

    }


    /* ======================================
       PRO TEAM DISTRIBUTION
    ====================================== */

    else if (currentAnalysis === "teams") {

        updateMapHeading(
            "PRO TEAM DISTRIBUTION",
            "GLOBAL PROFESSIONAL TEAM DISTRIBUTION",
            "TEAM VIEW"
        );

        if (typeof displayTeams === "function") {

            displayTeams(currentGame);

        } else if (typeof updateMapDisplay === "function") {

            updateMapDisplay();

        }

    }


    /* ======================================
       COUNTRY RANKING
    ====================================== */

    else if (currentAnalysis === "ranking") {

        updateMapHeading(
            "COUNTRY RANKING",
            "GLOBAL FPS COUNTRY RANKING",
            "RANKING VIEW"
        );

        if (typeof displayCountryRanking === "function") {

            displayCountryRanking(currentGame);

        } else {

            showMessage(
                "COUNTRY RANKING",
                "国別ランキング機能は次の処理で接続します。"
            );

        }

    }


    /* ======================================
       CONTINENT COMPARISON
    ====================================== */

    else if (currentAnalysis === "continent") {

        updateMapHeading(
            "CONTINENT COMPARISON",
            "GLOBAL CONTINENT ANALYSIS",
            "CONTINENT VIEW"
        );

        if (typeof displayContinentComparison === "function") {

            displayContinentComparison(currentGame);

        } else {

            showMessage(
                "CONTINENT COMPARISON",
                "大陸比較機能は次の処理で接続します。"
            );

        }

    }


    showAnalysisResult();

}


/* ==========================================
   MESSAGE
========================================== */

function showMessage(title, message) {

    if (!analysisResult) {
        return;
    }

    analysisResult.innerHTML = "";

    const heading =
        document.createElement("h3");

    heading.textContent = title;

    const paragraph =
        document.createElement("p");

    paragraph.textContent = message;

    analysisResult.appendChild(heading);

    analysisResult.appendChild(paragraph);

}


/* ==========================================
   GAME SELECT EVENT
========================================== */

gameSelect.addEventListener(
    "change",
    () => {

        updatePlatformOptions();

        console.log(
            "Selected Game:",
            gameSelect.value
        );

    }
);


/* ==========================================
   PLATFORM SELECT EVENT
========================================== */

platformSelect.addEventListener(
    "change",
    () => {

        currentPlatform =
            platformSelect.value;

    }
);


/* ==========================================
   ANALYSIS SELECT EVENT
========================================== */

analysisSelect.addEventListener(
    "change",
    () => {

        currentAnalysis =
            analysisSelect.value;

    }
);


/* ==========================================
   START BUTTON EVENT
========================================== */

searchButton.addEventListener(
    "click",
    startAnalysis
);


/* ==========================================
   INITIALIZE
========================================== */

updatePlatformOptions();

showAnalysisResult();


console.log(
    "FPS WORLD GIS Application Loaded"
);
