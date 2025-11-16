// 運勢の候補と対応する画像（同じフォルダに置く）
const fortunes = [
  { text: "大吉", image: "1.jpg" },
  { text: "中吉", image: "2.jpg" },
  { text: "小吉", image: "3.jpg" },
  { text: "吉",   image: "4.jpg" },
  { text: "凶",   image: "5.jpg" }
];

// HTML要素を取得
const resultElement = document.getElementById("result");
const resultImage   = document.getElementById("resultImage");
const button = document.getElementById("omikujiButton");

// ボタン押下時
button.addEventListener("click", () => {
  button.disabled = true;

  let count = 0;
  const maxCount = 15;

  const timer = setInterval(() => {
    const index = Math.floor(Math.random() * fortunes.length);

    // 文字の更新
    resultElement.textContent = fortunes[index].text;

    // 対応画像の更新
    resultImage.src = fortunes[index].image;

    count++;

    if (count >= maxCount) {
      clearInterval(timer);

      // 最終決定
      const finalIndex = Math.floor(Math.random() * fortunes.length);
      resultElement.textContent = fortunes[finalIndex].text;
      resultImage.src = fortunes[finalIndex].image;

      button.disabled = false;
    }
  }, 100); // ← ここがルーレットの速度（調整可）
});