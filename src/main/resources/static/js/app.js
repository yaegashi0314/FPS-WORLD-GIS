
// ======================================
// FPS WORLD GIS
// Application Settings
// ======================================

// ゲームごとの対応プラットフォーム
// ※初期設定。正式な対応状況はデータ登録時に確認する。
const gamePlatforms = {
    valorant: ["PC", "PS5", "Xbox Series X|S"],
    cs2: ["PC"],
    apex: ["PC", "PS5", "Xbox", "Nintendo Switch"],
    overwatch: ["PC", "PS5", "Xbox", "Nintendo Switch"],
    r6: ["PC", "PS5", "Xbox"],
    cod: ["PC", "PS5", "Xbox"]
};

// ゲームの表示名
const gameNames = {
    valorant: "VALORANT",
    cs2: "Counter-Strike 2",
    apex: "Apex Legends",
    overwatch: "Overwatch 2",
    r6: "Rainbow Six Siege",
    cod: "Call of Duty"
};

// HTML要素の取得
const gameSelect = document.getElementById("gameSelect");
const platformSelect = document.getElementById("platformSelect");
const analysisSelect = document.getElementById("analysisSelect");
const searchButton = document.getElementById("searchButton");

// 結果表示エリアを作成
const resultArea = document.createElement("div");

resultArea.id = "analysisResult";
resultArea.className = "sidebar-info";

resultArea.innerHTML = `
    <h3>ANALYSIS RESULT</h3>
    <p>分析条件を選択して開始してください。</p>
`;

document.querySelector(".sidebar").appendChild(resultArea);


// ======================================
// プラットフォーム選択の更新
// ======================================

function updatePlatforms() {

    const selectedGame = gameSelect.value;

    // 現在の選択肢を削除
    platformSelect.innerHTML = "";

    // ゲームに対応したプラットフォームを取得
    const platforms = gamePlatforms[selectedGame] || ["PC"];

    // 選択肢を追加
    platforms.forEach(platform => {

        const option = document.createElement("option");

        option.value = platform;
        option.textContent = platform;

        platformSelect.appendChild(option);

    });

}

// ゲーム変更時に実行
gameSelect.addEventListener("change", updatePlatforms);


// ======================================
// 分析処理
// ======================================

function startAnalysis() {

    const game = gameSelect.value;
    const platform = platformSelect.value;
    const analysis = analysisSelect.value;

    const gameName = gameNames[game];

    // 分析名
    const analysisNames = {
        players: "プレイヤー分布",
        teams: "プロチーム分布",
        ranking: "国別ランキング",
        continent: "大陸別比較"
    };

    const analysisName = analysisNames[analysis];

    // 結果を表示
    resultArea.innerHTML = `
        <h3>ANALYSIS RESULT</h3>

        <div class="result-item">
            <span>GAME</span>
            <strong>${gameName}</strong>
        </div>

        <div class="result-item">
            <span>PLATFORM</span>
            <strong>${platform}</strong>
        </div>

        <div class="result-item">
            <span>ANALYSIS</span>
            <strong>${analysisName}</strong>
        </div>

        <div class="result-message">
            <span class="status-dot"></span>
            分析条件を設定しました。
        </div>

        <p class="data-notice">
            現在、分析用データを準備中です。
            データが登録されていない項目は
            「データなし」として表示します。
        </p>
    `;

    console.log("FPS WORLD GIS Analysis");
    console.log("Game:", gameName);
    console.log("Platform:", platform);
    console.log("Analysis:", analysisName);

}

// 分析ボタン
searchButton.addEventListener("click", startAnalysis);


// ======================================
// 初期設定
// ======================================

updatePlatforms();

console.log("FPS WORLD GIS Application Loaded");
