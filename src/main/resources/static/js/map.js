
/* ==========================================
   FPS WORLD GIS
   World Map + Player Distribution
========================================== */


/* ==========================================
   MAP SETTINGS
========================================== */

const map = new maplibregl.Map({

    container: "map",

    style: "https://tiles.openfreemap.org/styles/liberty",

    center: [0, 20],

    zoom: 1.5,

    minZoom: 1,

    maxZoom: 18,

    attributionControl: true

});

// 他のJavaScriptからも地図を利用できるようにする
window.map = map;


// MapLibre controls
map.addControl(
    new maplibregl.NavigationControl(),
    "top-right"
);

map.addControl(
    new maplibregl.FullscreenControl(),
    "top-right"
);


/* ==========================================
   PLAYER DISTRIBUTION SETTINGS
========================================== */

const PLAYER_SOURCE_ID = "player-country-source";

const PLAYER_LAYER_ID = "player-country-fill";

const PLAYER_BORDER_LAYER_ID = "player-country-border";

let countryGeoJSON = null;

let playerDistributionActive = false;

let selectedGame = "valorant";

let countryPopup = null;

let playerDataLoaded = false;


/*
    国別プレイヤーデータ

    app.jsなどから以下の形式で設定する。

    window.FPS_PLAYER_DATA = {
        valorant: {
            USA: {
                count: 100000,
                type: "推定"
            }
        }
    };

    ※上記は形式の説明用。
    実際のデータとしては登録しない。
*/

if (!window.FPS_PLAYER_DATA) {
    window.FPS_PLAYER_DATA = {};
}


/* ==========================================
   COUNTRY GEOJSON URL
========================================== */

const COUNTRY_GEOJSON_URL =
    "https://raw.githubusercontent.com/datasets/geo-countries/master/data/countries.geojson";


/* ==========================================
   MAP LOAD
========================================== */

map.on("load", async () => {

    console.log("FPS WORLD GIS: World Map Loaded");

    await loadCountryGeoJSON();

});


/* ==========================================
   LOAD COUNTRY GEOJSON
========================================== */

async function loadCountryGeoJSON() {

    try {

        console.log("Country GeoJSON Loading...");

        const response = await fetch(
            COUNTRY_GEOJSON_URL
        );

        if (!response.ok) {
            throw new Error(
                "Country GeoJSONの取得に失敗しました"
            );
        }

        countryGeoJSON = await response.json();

        console.log(
            "Country GeoJSON Loaded:",
            countryGeoJSON.features.length
        );

        addPlayerCountryLayers();

playerDataLoaded = true;

// プレイヤーデータを更新
updatePlayerDistribution();

// 読み込み中にPLAYER DISTRIBUTIONが
// 選択されていた場合は自動でレイヤーを表示
if (playerDistributionActive) {

    showPlayerDistribution(selectedGame);

} else {

    updateDataStatus(
        "WORLD COUNTRY DATA LOADED"
    );

}

    } catch (error) {

        console.error(
            "Country GeoJSON Error:",
            error
        );

        updateDataStatus(
            "COUNTRY DATA LOAD ERROR"
        );

        const notice = document.getElementById(
            "playerDataNotice"
        );

        if (notice) {
            notice.textContent =
                "国境データを取得できませんでした。インターネット接続を確認してください。";
        }

    }

}


/* ==========================================
   COUNTRY PROPERTY HELPERS
========================================== */

function getCountryCode(properties) {

    return (
        properties.ISO_A3 ||
        properties.ISO_A3_EH ||
        properties.ADM0_A3 ||
        properties.iso_a3 ||
        ""
    ).toString().toUpperCase();

}


function getCountryName(properties) {

    return (
        properties.ADMIN ||
        properties.name ||
        properties.NAME ||
        properties.SOVEREIGNT ||
        "Unknown"
    );

}


/* ==========================================
   ADD COUNTRY LAYERS
========================================== */

function addPlayerCountryLayers() {

    if (!countryGeoJSON) {
        return;
    }

    if (map.getSource(PLAYER_SOURCE_ID)) {
        return;
    }

    const initialGeoJSON = prepareCountryGeoJSON();

    map.addSource(PLAYER_SOURCE_ID, {

        type: "geojson",

        data: initialGeoJSON

    });


    // Country fill
    map.addLayer({

        id: PLAYER_LAYER_ID,

        type: "fill",

        source: PLAYER_SOURCE_ID,

        layout: {

            visibility: "none"

        },

        paint: {

            "fill-color": [

                "case",

                ["==", ["get", "hasData"], true],

                [
                    "interpolate",

                    ["linear"],

                    ["get", "normalizedCount"],

                    0,
                    "#ff3030",

                    0.25,
                    "#f00068",

                    0.5,
                    "#d000a0",

                    0.75,
                    "#a000d8",

                    1,
                    "#7900ff"

                ],

                "#596575"

            ],

            "fill-opacity": 0.72

        }

    });


    // Country borders
    map.addLayer({

        id: PLAYER_BORDER_LAYER_ID,

        type: "line",

        source: PLAYER_SOURCE_ID,

        layout: {

            visibility: "none"

        },

        paint: {

            "line-color": "#d5dce8",

            "line-width": 0.45,

            "line-opacity": 0.55

        }

    });


    // Country click
    map.on(
        "click",
        PLAYER_LAYER_ID,
        handleCountryClick
    );


    // Mouse cursor
    map.on(
        "mouseenter",
        PLAYER_LAYER_ID,
        () => {

            map.getCanvas().style.cursor = "pointer";

        }
    );


    map.on(
        "mouseleave",
        PLAYER_LAYER_ID,
        () => {

            map.getCanvas().style.cursor = "";

        }
    );


    console.log(
        "Player Distribution Layers Added"
    );

}


/* ==========================================
   PREPARE COUNTRY GEOJSON
========================================== */

function prepareCountryGeoJSON() {

    if (!countryGeoJSON) {
        return null;
    }

    return {

        type: "FeatureCollection",

        features: countryGeoJSON.features.map(
            feature => {

                const properties = feature.properties || {};

                return {

                    ...feature,

                    properties: {

                        ...properties,

                        countryCode:
                            getCountryCode(properties),

                        countryName:
                            getCountryName(properties),

                        hasData: false,

                        playerCount: 0,

                        worldRank: null,

                        dataType: "NO DATA"

                    }

                };

            }
        )

    };

}


/* ==========================================
   UPDATE PLAYER DISTRIBUTION
========================================== */

function updatePlayerDistribution() {

    if (!playerDataLoaded || !countryGeoJSON) {
        return;
    }

    const gameData =
        window.FPS_PLAYER_DATA[selectedGame] || {};

    const countries = Object.entries(gameData)
        .map(([code, data]) => ({

            code: code.toUpperCase(),

            count: Number(data.count),

            type: data.type || "不明"

        }))
        .filter(item =>
            Number.isFinite(item.count) &&
            item.count >= 0
        )
        .sort((a, b) => b.count - a.count);


    // Create ranking
    const ranking = new Map();

    countries.forEach((item, index) => {

        ranking.set(
            item.code,
            index + 1
        );

    });


    // Find maximum player count
    const maxCount = countries.length > 0
        ? Math.max(...countries.map(item => item.count))
        : 0;


    const updatedGeoJSON = {

        type: "FeatureCollection",

        features: countryGeoJSON.features.map(
            feature => {

                const properties = feature.properties || {};

                const code = getCountryCode(properties);

                const countryData = gameData[code];

                const count = countryData
                    ? Number(countryData.count)
                    : null;

                const hasData =
                    countryData !== undefined &&
                    Number.isFinite(count) &&
                    count >= 0;

                return {

                    ...feature,

                    properties: {

                        ...properties,

                        countryCode: code,

                        countryName:
                            getCountryName(properties),

                        hasData: hasData,

                        playerCount:
                            hasData ? count : 0,

                        normalizedCount:
                            hasData && maxCount > 0
                                ? count / maxCount
                                : 0,

                        worldRank:
                            hasData
                                ? ranking.get(code) || null
                                : null,

                        dataType:
                            hasData
                                ? countryData.type || "不明"
                                : "NO DATA"

                    }

                };

            }
        )

    };


    const source = map.getSource(
        PLAYER_SOURCE_ID
    );

    if (source) {

        source.setData(updatedGeoJSON);

    }


    updatePlayerNotice(countries.length);

}


/* ==========================================
   COUNTRY CLICK
========================================== */

function handleCountryClick(event) {

    if (!event.features || event.features.length === 0) {
        return;
    }

    const properties =
        event.features[0].properties;

    const countryName =
        properties.countryName || "Unknown";

    const hasData =
        properties.hasData === true ||
        properties.hasData === "true";

    const playerCount =
        Number(properties.playerCount);

    const worldRank =
        properties.worldRank;

    const dataType =
        properties.dataType || "NO DATA";


    // Sidebar information
    const countryInfo =
        document.getElementById("countryInfo");

    const nameElement =
        document.getElementById("countryName");

    const countElement =
        document.getElementById("countryPlayerCount");

    const rankElement =
        document.getElementById("countryRank");

    const typeElement =
        document.getElementById("countryDataType");


    if (countryInfo) {
        countryInfo.hidden = false;
    }

    if (nameElement) {
        nameElement.textContent = countryName;
    }

    if (countElement) {

        countElement.textContent = hasData
            ? playerCount.toLocaleString() + " 人"
            : "データなし";

    }

    if (rankElement) {

        rankElement.textContent =
            hasData && worldRank
                ? worldRank + " 位"
                : "-";

    }

    if (typeElement) {

        typeElement.textContent =
            hasData ? dataType : "データなし";

    }


    // Popup
    if (countryPopup) {
        countryPopup.remove();
    }

    const popupContent = document.createElement("div");

    const title = document.createElement("div");

    title.className = "map-popup-title";

    title.textContent = countryName;

    popupContent.appendChild(title);


    const countRow = document.createElement("div");

    countRow.className = "map-popup-row";

    countRow.textContent = hasData
        ? "プレイヤー数: " + playerCount.toLocaleString() + " 人"
        : "プレイヤー数: データなし";

    popupContent.appendChild(countRow);


    const rankRow = document.createElement("div");

    rankRow.className = "map-popup-row";

    rankRow.textContent =
        hasData && worldRank
            ? "世界順位: " + worldRank + " 位"
            : "世界順位: -";

    popupContent.appendChild(rankRow);


    const typeRow = document.createElement("div");

    typeRow.className = "map-popup-row";

    typeRow.textContent =
        "データ種別: " + dataType;

    popupContent.appendChild(typeRow);


    countryPopup = new maplibregl.Popup({

        closeButton: true,

        closeOnClick: true,

        maxWidth: "260px"

    })
        .setLngLat(event.lngLat)
        .setDOMContent(popupContent)
        .addTo(map);

}


/* ==========================================
   SHOW PLAYER DISTRIBUTION
========================================== */

function showPlayerDistribution(game) {

    selectedGame = game || "valorant";

    playerDistributionActive = true;


    if (!playerDataLoaded) {

        console.log(
            "Country data is still loading."
        );

        return;

    }


    const fillLayer =
        map.getLayer(PLAYER_LAYER_ID);

    const borderLayer =
        map.getLayer(PLAYER_BORDER_LAYER_ID);


    if (fillLayer) {

        map.setLayoutProperty(
            PLAYER_LAYER_ID,
            "visibility",
            "visible"
        );

    }

    if (borderLayer) {

        map.setLayoutProperty(
            PLAYER_BORDER_LAYER_ID,
            "visibility",
            "visible"
        );

    }


    updatePlayerDistribution();

    updatePlayerLegend(true);

    updateDataStatus(
        "PLAYER DISTRIBUTION"
    );


    // Hide old country information
    const countryInfo =
        document.getElementById("countryInfo");

    if (countryInfo) {
        countryInfo.hidden = true;
    }


    // Map heading
    const mapTitle =
        document.getElementById("mapTitle");

    const mapSubtitle =
        document.getElementById("mapSubtitle");

    const mapLabel =
        document.getElementById("mapLabel");


    if (mapTitle) {
        mapTitle.textContent = "PLAYER DISTRIBUTION";
    }

    if (mapSubtitle) {
        mapSubtitle.textContent =
            "GLOBAL PC PLAYER DISTRIBUTION";
    }

    if (mapLabel) {
        mapLabel.textContent = "PLAYER VIEW";
    }

}


/* ==========================================
   HIDE PLAYER DISTRIBUTION
========================================== */

function hidePlayerDistribution() {

    playerDistributionActive = false;


    if (map.getLayer(PLAYER_LAYER_ID)) {

        map.setLayoutProperty(
            PLAYER_LAYER_ID,
            "visibility",
            "none"
        );

    }

    if (map.getLayer(PLAYER_BORDER_LAYER_ID)) {

        map.setLayoutProperty(
            PLAYER_BORDER_LAYER_ID,
            "visibility",
            "none"
        );

    }


    updatePlayerLegend(false);

    if (countryPopup) {

        countryPopup.remove();

        countryPopup = null;

    }

    const countryInfo =
        document.getElementById("countryInfo");

    if (countryInfo) {
        countryInfo.hidden = true;
    }

}


/* ==========================================
   PLAYER LEGEND
========================================== */

function updatePlayerLegend(show) {

    const legend =
        document.getElementById("playerLegend");

    const legendGame =
        document.getElementById("legendGame");


    if (legend) {
        legend.hidden = !show;
    }

    if (legendGame) {

        legendGame.textContent =
            getGameDisplayName(selectedGame) + " / PC";

    }

}


/* ==========================================
   PLAYER DATA NOTICE
========================================== */

function updatePlayerNotice(dataCount) {

    const notice =
        document.getElementById("playerDataNotice");

    if (!notice) {
        return;
    }

    if (dataCount === 0) {

        notice.textContent =
            "このゲームの国別プレイヤーデータはまだ登録されていません。データがない国はグレーで表示されます。";

        return;

    }

    notice.textContent =
        dataCount +
        "か国のデータを表示しています。色が濃いほどプレイヤー数が多い国です。";

}


/* ==========================================
   DATA STATUS
========================================== */

function updateDataStatus(message) {

    const status =
        document.getElementById("mapDataStatus");

    if (status) {
        status.textContent = message;
    }

}


/* ==========================================
   GAME NAME
========================================== */

function getGameDisplayName(game) {

    const names = {

        valorant: "VALORANT",

        cs2: "COUNTER-STRIKE 2",

        apex: "APEX LEGENDS",

        overwatch: "OVERWATCH 2",

        r6: "RAINBOW SIX SIEGE",

        cod: "CALL OF DUTY"

    };

    return names[game] || game.toUpperCase();

}


/* ==========================================
   SET PLAYER DATA
========================================== */

/*
    外部から国別データを登録する関数。

    使用形式:

    setPlayerDistributionData("valorant", {
        USA: {
            count: 100000,
            type: "推定"
        }
    });

    ※実際に使用する際は、出典のある数値を登録する。
*/

function setPlayerDistributionData(game, data) {

    if (!game || typeof data !== "object" || data === null) {
        console.error("Invalid player data.");
        return;
    }

    window.FPS_PLAYER_DATA[game] = data;

    if (selectedGame === game) {
        updatePlayerDistribution();
    }

}


/* ==========================================
   GLOBAL FUNCTIONS
========================================== */

window.showPlayerDistribution =
    showPlayerDistribution;

window.hidePlayerDistribution =
    hidePlayerDistribution;

window.updatePlayerDistribution =
    updatePlayerDistribution;

window.setPlayerDistributionData =
    setPlayerDistributionData;


/* ==========================================
   MAP ERROR
========================================== */

map.on("error", event => {

    console.error(
        "Map Error:",
        event.error
    );

});
