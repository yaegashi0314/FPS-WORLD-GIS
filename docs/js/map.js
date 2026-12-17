
// ================================
// FPS WORLD GIS
// World Map Settings
// ================================

const map = new maplibregl.Map({
    container: "map",
    style: "https://tiles.openfreemap.org/styles/liberty",
    center: [0, 20],
    zoom: 1.5,
    minZoom: 1,
    maxZoom: 18,
    attributionControl: true
});

// ズーム・回転ボタン
map.addControl(
    new maplibregl.NavigationControl(),
    "top-right"
);

// 全画面表示ボタン
map.addControl(
    new maplibregl.FullscreenControl(),
    "top-right"
);

// 地図読み込み完了
map.on("load", () => {
    console.log("FPS WORLD GIS: World Map Loaded");
});

// 地図読み込みエラー
map.on("error", (event) => {
    console.error("Map Error:", event.error);
});