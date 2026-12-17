/* ==========================================
   FPS WORLD GIS
   Real Pro Team Database
   Competitive Region Edition
   ========================================== */

// 競技地域の代表座標
// ※チームの本拠地ではなく、地域を示すための位置
const regionCoordinates = {
    "Americas": [-85, 15],
    "EMEA": [25, 38],
    "Pacific": [130, 20],
    "China": [105, 35],
    "APAC North": [140, 36],
    "APAC South": [115, -8],
    "Asia": [125, 30],
    "North America": [-100, 40],
    "South America": [-58, -15],
    "Europe": [15, 50],
    "MENA": [42, 25],
    "APAC": [125, 10]
};

// 登録チーム
const teamData = [];

function addTeams(game, region, names, source) {
    names.forEach(name => {
        teamData.push({
            name,
            game,
            region,
            coordinates: [...regionCoordinates[region]],
            source
        });
    });
}

// ==========================================
// 1. VALORANT
// VCT 2027 Partner Teams
// ==========================================

addTeams("valorant", "Americas", [
    "100 Thieves",
    "G2 Esports",
    "KRÜ Visa",
    "Leviatán Esports",
    "LOUD",
    "MIBR",
    "NRG",
    "Sentinels"
], "VCT 2027 Partner Teams");

addTeams("valorant", "EMEA", [
    "BBL Esports",
    "FNATIC",
    "FUT Esports",
    "Gentle Mates",
    "Karmine Corp",
    "Team Heretics",
    "Team Liquid",
    "Team Vitality"
], "VCT 2027 Partner Teams");

addTeams("valorant", "Pacific", [
    "Crazy Raccoon",
    "FULL SENSE",
    "GAM Esports",
    "Gen.G",
    "Paper Rex",
    "Rex Regum Qeon",
    "T1",
    "ZETA DIVISION"
], "VCT 2027 Partner Teams");

addTeams("valorant", "China", [
    "ALL GAMERS",
    "Bilibili Gaming",
    "EDWARD Gaming",
    "JD GAMING",
    "Trace Esports",
    "TYLOO GAMING",
    "Weibo Gaming",
    "Xi Lai Gaming"
], "VCT 2027 Partner Teams");

// ==========================================
// 2. COUNTER-STRIKE 2
// Valve / major tournament teams
// ==========================================

addTeams("cs2", "Europe", [
    "MOUZ",
    "Team Vitality",
    "BetBoom Team",
    "Team Spirit",
    "Aurora",
    "Natus Vincere",
    "Falcons",
    "FUT Esports",
    "G2 Esports",
    "Nemiga",
    "1win",
    "PARIVISION",
    "Astralis",
    "Virtus.pro",
    "HEROIC",
    "GamerLegion",
    "BIG",
    "B8",
    "fnatic",
    "Eternal Fire"
], "Valve / CS2 public rankings");

addTeams("cs2", "Americas", [
    "FURIA",
    "Legacy",
    "MIBR",
    "9z",
    "Team Liquid",
    "FaZe Clan",
    "paiN Gaming",
    "M80",
    "Wildcard",
    "NRG"
], "Valve / CS2 public rankings");

addTeams("cs2", "Asia", [
    "The MongolZ",
    "TYLOO",
    "Lynn Vision Gaming"
], "Valve / CS2 public rankings");

// ==========================================
// 3. APEX LEGENDS
// ALGS Year 6 2026 teams
// ==========================================

addTeams("apex", "Americas", [
    "Team Liquid",
    "Sentinels",
    "Team WaR",
    "DINOS",
    "World Wide",
    "Crazy Thieves"
], "ALGS Year 6 Split 2");

addTeams("apex", "EMEA", [
    "Alliance",
    "Aurora",
    "Geekay Esports",
    "Forged Wolves"
], "ALGS Year 6 Split 2");

addTeams("apex", "APAC North", [
    "NOEZ FOXX",
    "ZETA DIVISION",
    "UNLIMIT",
    "PXX"
], "ALGS Year 6 Split 2");

addTeams("apex", "APAC South", [
    "VK GAMING",
    "LawsonTicketXone"
], "ALGS Year 6 Split 2");

// ==========================================
// 4. OVERWATCH 2
// OWCS 2026 Partner Teams
// ==========================================

addTeams("overwatch", "Asia", [
    "Crazy Raccoon",
    "T1",
    "Team Falcons",
    "ZETA DIVISION"
], "OWCS 2026 Partner Teams");

addTeams("overwatch", "EMEA", [
    "Twisted Minds",
    "Virtus.pro",
    "Team Peps"
], "OWCS 2026 Partner Teams");

addTeams("overwatch", "North America", [
    "Spacestation Gaming",
    "Team Liquid",
    "Dallas Fuel",
    "Disguised"
], "OWCS 2026 Partner Teams");

addTeams("overwatch", "China", [
    "Weibo Gaming",
    "JD Gaming",
    "All Gamers",
    "Milk Tea"
], "OWCS 2026 Partner Teams");

// ==========================================
// 5. RAINBOW SIX SIEGE
// Six Invitational 2026 participants
// ==========================================

addTeams("r6", "North America", [
    "M80",
    "Wildcard",
    "Shopify Rebellion",
    "Spacestation Gaming",
    "Oxygen Esports"
], "Six Invitational 2026");

addTeams("r6", "South America", [
    "Ninjas in Pyjamas",
    "FURIA",
    "FaZe Clan",
    "Black Dragons",
    "Fluxo W7M"
], "Six Invitational 2026");

addTeams("r6", "EMEA", [
    "Team Heretics",
    "Team Falcons",
    "G2 Esports",
    "Team Secret"
], "Six Invitational 2026");

addTeams("r6", "APAC", [
    "Weibo Gaming",
    "BNX FEARX",
    "Elevate",
    "Daystar",
    "Dplus KIA",
    "ENTERPRISE Esports"
], "Six Invitational 2026");

// ==========================================
// 6. CALL OF DUTY
// CDL 2027 Teams
// ==========================================

addTeams("cod", "Americas", [
    "OpTic Texas",
    "Toronto KOI",
    "FaZe Vegas",
    "Houston Empire",
    "Los Angeles Thieves",
    "M80 Boston",
    "Vancouver Surge",
    "Cloud9 New York",
    "Miami Heretics",
    "Carolina Royal Ravens"
], "CDL 2027");

addTeams("cod", "EMEA", [
    "Paris Gentle Mates",
    "Riyadh Falcons"
], "CDL 2027");

// ==========================================
// MAP MARKERS
// ==========================================

let teamMarkers = [];

function createRankingArea() {
    let area = document.getElementById("countryRanking");

    if (area) return area;

    area = document.createElement("div");
    area.id = "countryRanking";
    area.className = "ranking-panel";
    area.style.display = "none";

    const sidebar = document.querySelector(".sidebar");

    if (sidebar) {
        sidebar.appendChild(area);
    }

    return area;
}

function clearTeamMarkers() {
    teamMarkers.forEach(marker => marker.remove());
    teamMarkers = [];
}

// 同じ地域のマーカーが重ならないように少しずつずらす
function getMarkerCoordinates(team, index, total) {
    const base = regionCoordinates[team.region];

    const columns = 5;
    const spacing = 1.5;

    const column = index % columns;
    const row = Math.floor(index / columns);

    const offsetX = (column - 2) * spacing;
    const offsetY = (row - (Math.ceil(total / columns) - 1) / 2) * spacing;

    return [
        base[0] + offsetX,
        base[1] + offsetY
    ];
}

function createTeamMarker(team, coordinates) {
    const markerElement = document.createElement("div");
    markerElement.className = "team-marker";

    const popup = new maplibregl.Popup({
        offset: 20
    }).setHTML(`
        <div class="team-popup">
            <h3>${team.name}</h3>
            <p>GAME: ${team.game.toUpperCase()}</p>
            <p>REGION: ${team.region}</p>
            <p>DATA: ${team.source}</p>
            <small>Competitive Region Data</small>
        </div>
    `);

    const marker = new maplibregl.Marker({
        element: markerElement,
        anchor: "center"
    })
        .setLngLat(coordinates)
        .setPopup(popup)
        .addTo(map);

    teamMarkers.push(marker);
}

// ==========================================
// DISPLAY TEAMS
// ==========================================

function displayTeams(selectedGame = "all") {
    clearTeamMarkers();

    const filteredTeams = selectedGame === "all"
        ? teamData
        : teamData.filter(team => team.game === selectedGame);

    const regionGroups = {};

    filteredTeams.forEach(team => {
        if (!regionGroups[team.region]) {
            regionGroups[team.region] = [];
        }

        regionGroups[team.region].push(team);
    });

    Object.entries(regionGroups).forEach(([region, teams]) => {
        teams.forEach((team, index) => {
            const coordinates = getMarkerCoordinates(
                team,
                index,
                teams.length
            );

            createTeamMarker(team, coordinates);
        });
    });

    console.log("Real pro teams displayed:", filteredTeams.length);
}

// ==========================================
// REGIONAL RANKING
// ==========================================

function displayRegionRanking(selectedGame) {
    clearTeamMarkers();

    const area = createRankingArea();

    if (!area) return;

    area.style.display = "block";

    const filteredTeams = teamData.filter(
        team => team.game === selectedGame
    );

    const regionCounts = {};

    filteredTeams.forEach(team => {
        regionCounts[team.region] =
            (regionCounts[team.region] || 0) + 1;
    });

    const ranking = Object.entries(regionCounts)
        .sort((a, b) => b[1] - a[1]);

    area.innerHTML = `
        <h3>COMPETITIVE REGION RANKING</h3>
        <p class="ranking-subtitle">
            REGISTERED PRO TEAM COUNT
        </p>
    `;

    if (ranking.length === 0) {
        area.innerHTML += `
            <p class="ranking-empty">
                No team data available.
            </p>
        `;
        return;
    }

    ranking.forEach(([region, count], index) => {
        const row = document.createElement("div");
        row.className = "ranking-item";

        const rank = document.createElement("span");
        rank.className = "ranking-number";
        rank.textContent = "#" + (index + 1);

        const name = document.createElement("strong");
        name.className = "ranking-country";
        name.textContent = region;

        const value = document.createElement("span");
        value.className = "ranking-count";
        value.textContent = count + " teams";

        row.append(rank, name, value);

        row.addEventListener("click", () => {
            displayRegionTeams(region, selectedGame);
        });

        area.appendChild(row);
    });

    const notice = document.createElement("p");
    notice.className = "ranking-notice";
    notice.textContent =
        "Counts are based on registered teams in this database.";

    area.appendChild(notice);
}

// ==========================================
// DISPLAY TEAMS IN SELECTED REGION
// ==========================================

function displayRegionTeams(region, selectedGame) {
    clearTeamMarkers();

    const selectedTeams = teamData.filter(team =>
        team.region === region &&
        team.game === selectedGame
    );

    if (selectedTeams.length === 0) return;

    const base = regionCoordinates[region];

    map.flyTo({
        center: base,
        zoom: 3.5,
        speed: 1.2,
        curve: 1.4
    });

    selectedTeams.forEach((team, index) => {
        const coordinates = getMarkerCoordinates(
            team,
            index,
            selectedTeams.length
        );

        createTeamMarker(team, coordinates);
    });

    console.log("Selected region:", region);
}

// 既存の関数名との互換用
function displayCountryRanking(selectedGame) {
    displayRegionRanking(selectedGame);
}

function displayCountryTeams(region, selectedGame) {
    displayRegionTeams(region, selectedGame);
}

// ==========================================
// UPDATE DISPLAY
// ==========================================

function updateMapDisplay() {
    const gameSelect = document.getElementById("gameSelect");
    const analysisSelect = document.getElementById("analysisSelect");

    const area = createRankingArea();

    if (!gameSelect || !analysisSelect) return;

    const selectedGame = gameSelect.value;
    const selectedAnalysis = analysisSelect.value;

    if (selectedAnalysis === "teams") {
        if (area) area.style.display = "none";

        displayTeams(selectedGame);

    } else if (selectedAnalysis === "ranking") {
        displayRegionRanking(selectedGame);

    } else {
        clearTeamMarkers();

        if (area) area.style.display = "none";
    }
}

// ==========================================
// INITIALIZATION
// ==========================================

function initializeTeamMarkers() {
    createRankingArea();
    updateMapDisplay();

    console.log("FPS WORLD GIS: Real Team Database Loaded");
    console.log("Registered teams:", teamData.length);
}

if (map.loaded()) {
    initializeTeamMarkers();
} else {
    map.once("load", initializeTeamMarkers);
}

document.getElementById("gameSelect")
    .addEventListener("change", updateMapDisplay);

document.getElementById("analysisSelect")
    .addEventListener("change", updateMapDisplay);

console.log("teams.js loaded");

/* ==========================================
   RANKING DATA & TEAM FILTERS
   2026-12-17
   ========================================== */

// ランキング情報
// rank: 順位
// points: ポイント
// metric: ランキングの種類
// 未確認チームは登録しない（未評価）

const rankingData = [
    // ======================================
    // VALORANT - Riot Global Power Rankings
    // 2026-10-18
    // ======================================
    { game: "valorant", name: "LOUD", rank: 1, points: 1548, metric: "Riot GPR" },
    { game: "valorant", name: "Team Vitality", rank: 2, points: 1504, metric: "Riot GPR" },
    { game: "valorant", name: "Leviatán Esports", rank: 3, points: 1495, metric: "Riot GPR" },
    { game: "valorant", name: "100 Thieves", rank: 4, points: 1487, metric: "Riot GPR" },
    { game: "valorant", name: "G2 Esports", rank: 5, points: 1417, metric: "Riot GPR" },
    { game: "valorant", name: "NRG", rank: 6, points: 1416, metric: "Riot GPR" },
    { game: "valorant", name: "Paper Rex", rank: 8, points: 1384, metric: "Riot GPR" },
    { game: "valorant", name: "Karmine Corp", rank: 9, points: 1379, metric: "Riot GPR" },
    { game: "valorant", name: "T1", rank: 11, points: 1357, metric: "Riot GPR" },
    { game: "valorant", name: "Team Liquid", rank: 12, points: 1343, metric: "Riot GPR" },
    { game: "valorant", name: "MIBR", rank: 13, points: 1311, metric: "Riot GPR" },
    { game: "valorant", name: "Gen.G", rank: 14, points: 1290, metric: "Riot GPR" },
    { game: "valorant", name: "Team Heretics", rank: 15, points: 1278, metric: "Riot GPR" },
    { game: "valorant", name: "FNATIC", rank: 18, points: 1267, metric: "Riot GPR" },
    { game: "valorant", name: "Sentinels", rank: 31, points: 1205, metric: "Riot GPR" },
    { game: "valorant", name: "KRÜ Visa", rank: 32, points: 1201, metric: "Riot GPR" },
    { game: "valorant", name: "ZETA DIVISION", rank: 33, points: 1194, metric: "Riot GPR" },
    { game: "valorant", name: "ALL GAMERS", rank: 36, points: 1173, metric: "Riot GPR" },
    { game: "valorant", name: "Xi Lai Gaming", rank: 37, points: 1172, metric: "Riot GPR" },
    { game: "valorant", name: "Bilibili Gaming", rank: 39, points: 1167, metric: "Riot GPR" },
    { game: "valorant", name: "JD GAMING", rank: 40, points: 1154, metric: "Riot GPR" },
    { game: "valorant", name: "Trace Esports", rank: 47, points: 1070, metric: "Riot GPR" },

    // ======================================
    // CS2 - Valve Regional Standings
    // 2026-12-16
    // ======================================
    { game: "cs2", name: "FURIA", rank: 1, points: 1993, metric: "Valve VRS" },
    { game: "cs2", name: "MOUZ", rank: 2, points: 1896, metric: "Valve VRS" },
    { game: "cs2", name: "Team Vitality", rank: 3, points: 1861, metric: "Valve VRS" },
    { game: "cs2", name: "Team Spirit", rank: 4, points: 1857, metric: "Valve VRS" },
    { game: "cs2", name: "Natus Vincere", rank: 5, points: 1834, metric: "Valve VRS" },
    { game: "cs2", name: "FUT Esports", rank: 6, points: 1816, metric: "Valve VRS" },
    { game: "cs2", name: "G2 Esports", rank: 7, points: 1810, metric: "Valve VRS" },
    { game: "cs2", name: "BetBoom Team", rank: 8, points: 1763, metric: "Valve VRS" },
    { game: "cs2", name: "Aurora", rank: 9, points: 1763, metric: "Valve VRS" },
    { game: "cs2", name: "1win", rank: 10, points: 1762, metric: "Valve VRS" },
    { game: "cs2", name: "Falcons", rank: 11, points: 1700, metric: "Valve VRS" },
    { game: "cs2", name: "The MongolZ", rank: 12, points: 1690, metric: "Valve VRS" },
    { game: "cs2", name: "Ninjas in Pyjamas", rank: 13, points: 1637, metric: "Valve VRS" },

    // ======================================
    // APEX LEGENDS
    // 公式チーム順位の確認ができるまで未評価
    // ======================================

    // ======================================
    // OVERWATCH 2 - OWCS World Finals
    // 2026-12-06
    // 大会最終順位。年間ランキングとは別指標。
    // ======================================
    { game: "overwatch", name: "T1", rank: 1, points: null, metric: "OWCS World Finals 2026" },
    { game: "overwatch", name: "ZETA DIVISION", rank: 2, points: null, metric: "OWCS World Finals 2026" },
    { game: "overwatch", name: "Crazy Raccoon", rank: 3, points: null, metric: "OWCS World Finals 2026" },

    // ======================================
    // RAINBOW SIX SIEGE - Ubisoft SI Points
    // 2026 season
    // ======================================
    { game: "r6", name: "FaZe Clan", rank: 1, points: 3530, metric: "Ubisoft SI Points" },
    { game: "r6", name: "Team Falcons", rank: 3, points: 2905, metric: "Ubisoft SI Points" },
    { game: "r6", name: "G2 Esports", rank: 4, points: 2465, metric: "Ubisoft SI Points" },
    { game: "r6", name: "Weibo Gaming", rank: 7, points: 2260, metric: "Ubisoft SI Points" },

    // ======================================
    // CALL OF DUTY - CDL 2027
    // Official standings
    // ======================================
    { game: "cod", name: "OpTic Texas", rank: 1, points: null, metric: "CDL 2027 Standings" },
    { game: "cod", name: "Toronto KOI", rank: 2, points: null, metric: "CDL 2027 Standings" },
    { game: "cod", name: "FaZe Vegas", rank: 3, points: null, metric: "CDL 2027 Standings" },
    { game: "cod", name: "Houston Empire", rank: 4, points: null, metric: "CDL 2027 Standings" },
    { game: "cod", name: "Los Angeles Thieves", rank: 5, points: null, metric: "CDL 2027 Standings" },
    { game: "cod", name: "Paris Gentle Mates", rank: 6, points: null, metric: "CDL 2027 Standings" },
    { game: "cod", name: "M80 Boston", rank: 7, points: null, metric: "CDL 2027 Standings" },
    { game: "cod", name: "Vancouver Surge", rank: 8, points: null, metric: "CDL 2027 Standings" },
    { game: "cod", name: "Riyadh Falcons", rank: 9, points: null, metric: "CDL 2027 Standings" },
    { game: "cod", name: "Cloud9 New York", rank: 10, points: null, metric: "CDL 2027 Standings" },
    { game: "cod", name: "Miami Heretics", rank: 13, points: null, metric: "CDL 2027 Standings" },
    { game: "cod", name: "Carolina Royal Ravens", rank: 15, points: null, metric: "CDL 2027 Standings" }
];

// ==========================================
// APPLY RANKING DATA
// ==========================================

function normalizeTeamName(name) {
    return name
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "");
}

function getTier(rank) {
    if (rank === null || rank === undefined) return "UNRANKED";
    if (rank <= 5) return "S";
    if (rank <= 10) return "A";
    if (rank <= 20) return "B";
    return "C";
}

function applyRankingData() {
    teamData.forEach(team => {
        const found = rankingData.find(item =>
            item.game === team.game &&
            normalizeTeamName(item.name) === normalizeTeamName(team.name)
        );

        if (found) {
            team.rank = found.rank;
            team.points = found.points;
            team.metric = found.metric;
            team.tier = getTier(found.rank);
            team.rankingDate = "2026-12-17";
        } else {
            team.rank = null;
            team.points = null;
            team.metric = "No verified ranking";
            team.tier = "UNRANKED";
            team.rankingDate = null;
        }
    });
}

applyRankingData();

// ==========================================
// MARKER DESIGN
// ==========================================

const tierStyles = {
    S: { color: "#ff3434", size: 32 },
    A: { color: "#ff982e", size: 26 },
    B: { color: "#18b9e8", size: 21 },
    C: { color: "#929eae", size: 16 },
    UNRANKED: { color: "#d7dce3", size: 12 }
};

// ==========================================
// FILTER UI
// ==========================================

function setupTeamFilters() {
    const sidebar = document.querySelector(".sidebar");
    if (!sidebar) return;

    if (document.getElementById("teamFilterPanel")) return;

    const panel = document.createElement("div");
    panel.id = "teamFilterPanel";
    panel.innerHTML = `
        <h3>TEAM FILTERS</h3>

        <label for="regionFilter">COMPETITIVE REGION</label>
        <select id="regionFilter">
            <option value="all">All Regions</option>
        </select>

        <label for="tierFilter">TEAM RANK</label>
        <select id="tierFilter">
            <option value="all">All Ranks</option>
            <option value="S">S Rank</option>
            <option value="A">A Rank</option>
            <option value="B">B Rank</option>
            <option value="C">C Rank</option>
            <option value="UNRANKED">Unranked</option>
        </select>

        <label for="teamSearchFilter">TEAM SEARCH</label>
        <input
            id="teamSearchFilter"
            type="text"
            placeholder="Search team name..."
        />

        <div id="teamFilterCount"></div>
    `;

    sidebar.appendChild(panel);

    const style = document.createElement("style");
    style.textContent = `
        #teamFilterPanel {
            margin-top: 20px;
            padding: 16px;
            background: #101d2e;
            border: 1px solid #263d58;
            border-radius: 8px;
        }

        #teamFilterPanel h3 {
            color: #00a8ff;
            font-size: 15px;
            margin: 0 0 16px;
            letter-spacing: 1px;
        }

        #teamFilterPanel label {
            display: block;
            color: #8194ad;
            font-size: 10px;
            margin: 14px 0 6px;
            letter-spacing: 1px;
        }

        #teamFilterPanel select,
        #teamFilterPanel input {
            width: 100%;
            padding: 10px;
            background: #080d16;
            color: #e8edf5;
            border: 1px solid #334a64;
            border-radius: 5px;
            outline: none;
        }

        #teamFilterPanel select:focus,
        #teamFilterPanel input:focus {
            border-color: #00a8ff;
        }

        #teamFilterCount {
            color: #00df9a;
            font-size: 11px;
            margin-top: 14px;
        }

        .team-marker {
            border-radius: 50%;
            border: 2px solid #ffffff;
            cursor: pointer;
            transition: transform 0.2s, box-shadow 0.2s;
        }

        .team-marker:hover {
            transform: scale(1.3);
            z-index: 10;
        }

        .team-popup {
            color: #182333;
            min-width: 190px;
            font-family: "Segoe UI", sans-serif;
        }

        .team-popup h3 {
            font-size: 15px;
            margin-bottom: 10px;
        }

        .team-popup p {
            font-size: 12px;
            margin: 6px 0;
        }
    `;

    document.head.appendChild(style);

    document.getElementById("regionFilter")
        .addEventListener("change", updateMapDisplay);

    document.getElementById("tierFilter")
        .addEventListener("change", updateMapDisplay);

    document.getElementById("teamSearchFilter")
        .addEventListener("input", updateMapDisplay);

    updateRegionFilter();
}

// ==========================================
// REGION FILTER OPTIONS
// ==========================================

function updateRegionFilter() {
    const regionSelect = document.getElementById("regionFilter");
    const gameSelect = document.getElementById("gameSelect");

    if (!regionSelect || !gameSelect) return;

    const selectedGame = gameSelect.value;

    const teams = selectedGame === "all"
        ? teamData
        : teamData.filter(team => team.game === selectedGame);

    const regions = [...new Set(teams.map(team => team.region))]
        .sort();

    const previousValue = regionSelect.value;

    regionSelect.innerHTML =
        `<option value="all">All Regions</option>`;

    regions.forEach(region => {
        const option = document.createElement("option");
        option.value = region;
        option.textContent = region;
        regionSelect.appendChild(option);
    });

    if (regions.includes(previousValue)) {
        regionSelect.value = previousValue;
    }
}

// ==========================================
// FILTERED TEAM LIST
// ==========================================

function getFilteredTeams() {
    const gameSelect = document.getElementById("gameSelect");

    const selectedGame = gameSelect
        ? gameSelect.value
        : "all";

    const region = document.getElementById("regionFilter")?.value || "all";
    const tier = document.getElementById("tierFilter")?.value || "all";
    const search = (
        document.getElementById("teamSearchFilter")?.value || ""
    ).trim().toLowerCase();

    return teamData.filter(team => {
        const gameMatch =
            selectedGame === "all" || team.game === selectedGame;

        const regionMatch =
            region === "all" || team.region === region;

        const tierMatch =
            tier === "all" || team.tier === tier;

        const searchMatch =
            team.name.toLowerCase().includes(search);

        return gameMatch && regionMatch && tierMatch && searchMatch;
    });
}

// ==========================================
// RANKED TEAM MARKER
// ==========================================

function createTeamMarker(team, coordinates) {
    const markerElement = document.createElement("div");
    const style = tierStyles[team.tier] || tierStyles.UNRANKED;

    markerElement.className = "team-marker";
    markerElement.style.width = style.size + "px";
    markerElement.style.height = style.size + "px";
    markerElement.style.backgroundColor = style.color;
    markerElement.style.boxShadow =
        `0 0 12px ${style.color}`;

    const rankText = team.rank
        ? `#${team.rank}`
        : "Unranked";

    const pointsText = team.points !== null
        ? `${team.points} points`
        : "Points unavailable";

    const popup = new maplibregl.Popup({
        offset: 20
    }).setHTML(`
        <div class="team-popup">
            <h3>${team.name}</h3>
            <p>GAME: ${team.game.toUpperCase()}</p>
            <p>REGION: ${team.region}</p>
            <p>RANK: ${rankText}</p>
            <p>TIER: ${team.tier}</p>
            <p>POINTS: ${pointsText}</p>
            <p>METRIC: ${team.metric}</p>
            <p>SOURCE: ${team.source}</p>
            <small>
                ${team.rankingDate
                    ? "Ranking checked: " + team.rankingDate
                    : "No verified ranking data"}
            </small>
        </div>
    `);

    const marker = new maplibregl.Marker({
        element: markerElement,
        anchor: "center"
    })
        .setLngLat(coordinates)
        .setPopup(popup)
        .addTo(map);

    teamMarkers.push(marker);
}

// ==========================================
// DISPLAY FILTERED TEAMS
// ==========================================

function displayTeams() {
    clearTeamMarkers();

    const filteredTeams = getFilteredTeams();
    const regionGroups = {};

    filteredTeams.forEach(team => {
        if (!regionGroups[team.region]) {
            regionGroups[team.region] = [];
        }

        regionGroups[team.region].push(team);
    });

    Object.entries(regionGroups).forEach(([region, teams]) => {
        teams.forEach((team, index) => {
            const coordinates = getMarkerCoordinates(
                team,
                index,
                teams.length
            );

            createTeamMarker(team, coordinates);
        });
    });

    const count = document.getElementById("teamFilterCount");

    if (count) {
        count.textContent =
            `Displaying ${filteredTeams.length} / ${teamData.length} teams`;
    }

    console.log("Filtered teams:", filteredTeams.length);
}


// ==========================================
// UPDATED DISPLAY CONTROL
// PLAYER / TEAM / RANKING
// ==========================================

function updateMapDisplay() {

    const gameSelect =
        document.getElementById("gameSelect");

    const analysisSelect =
        document.getElementById("analysisSelect");

    const area = createRankingArea();

    if (!gameSelect || !analysisSelect) {
        return;
    }

    const selectedGame = gameSelect.value;

    const selectedAnalysis = analysisSelect.value;


    // 地域フィルターを更新
    updateRegionFilter();


    // ======================================
    // PLAYER DISTRIBUTION
    // ======================================

    if (selectedAnalysis === "players") {

        clearTeamMarkers();

        if (area) {
            area.style.display = "none";
        }

        if (typeof showPlayerDistribution === "function") {

            showPlayerDistribution(selectedGame);

        }

    }


    // ======================================
    // PRO TEAM DISTRIBUTION
    // ======================================

    else if (selectedAnalysis === "teams") {

        if (typeof hidePlayerDistribution === "function") {

            hidePlayerDistribution();

        }

        if (area) {
            area.style.display = "none";
        }

        displayTeams();

    }


    // ======================================
    // COUNTRY RANKING
    // ======================================

    else if (selectedAnalysis === "ranking") {

        if (typeof hidePlayerDistribution === "function") {

            hidePlayerDistribution();

        }

        clearTeamMarkers();

        if (area) {
            area.style.display = "block";
        }

        displayRegionRanking(selectedGame);

    }


    // ======================================
    // CONTINENT COMPARISON
    // ======================================

    else if (selectedAnalysis === "continent") {

        if (typeof hidePlayerDistribution === "function") {

            hidePlayerDistribution();

        }

        clearTeamMarkers();

        if (area) {
            area.style.display = "none";
        }

    }

}


// ==========================================
// START FILTER SYSTEM
// ==========================================

setupTeamFilters();
updateMapDisplay();

console.log("FPS WORLD GIS: Ranking and Filter System Loaded");
console.log(
    "Ranked teams:",
    teamData.filter(team => team.rank !== null).length
);
console.log(
    "Unranked teams:",
    teamData.filter(team => team.rank === null).length
);