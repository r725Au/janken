//それぞれの手の変数を定義
const gu = document.getElementById("gu");
const tyoki = document.getElementById("tyoki");
const pa = document.getElementById("pa");
const result = document.getElementById("result");

//クリック時の処理
/*クリックされるとそれぞれの中身をplay()に渡す */
gu.addEventListener("click", ()=>{
    play("グー");
})

tyoki.addEventListener("click", () => {
  play("チョキ");
});

pa.addEventListener("click", () => {
  play("パー");
});


//チートモードボタンの切り替え
const cheat = document.getElementById("cheatMode")
//初めはチートモードをオフ
let cheatMode = false;
cheat.addEventListener("click", () => {
  if (cheatMode == true){
    cheatMode = false;
  }else{
    cheatMode = true;
  }
  console.log(cheatMode);
});



//勝敗判定
function play(playerHand) {
//handsという配列を作成
  const hands = ["グー", "チョキ", "パー"];
  /*
  Math.random() -> 0以上1未満のランダムな小数
  ->に3をかけるから0以上3未満とする
  Math.floor()で小数を切り捨て -> 0,1,2のどれか
  computerHand[0]だとグーに該当する(他二つも同様)
   */
  //const computerHand = hands[Math.floor(Math.random() * 3)];

  let computerHand;

  if (cheatMode){
    if (playerHand === "グー") computerHand = "チョキ";
    if (playerHand === "チョキ") computerHand = "パー";
    if (playerHand === "パー") computerHand = "グー";
  }else {
    computerHand = hands[Math.floor(Math.random() * 3)];
  }

  let judge = "";

  if (playerHand === computerHand) {
    judge = "あいこ";
  } else if (
    (playerHand === "グー" && computerHand === "チョキ") ||
    (playerHand === "チョキ" && computerHand === "パー") ||
    (playerHand === "パー" && computerHand === "グー")
  ) {
    judge = "勝ち";
  } else {
    judge = "負け";
  }

  result.textContent =
    `あなた：${playerHand} / 相手：${computerHand} → ${judge}`;
  
    // 色を変える
  color(judge);
}


//文字色変化
function color(judge) {
   // 一旦クラスを全部消す
  result.classList.remove("win", "lose", "draw");
  if (judge === "勝ち") {
    result.classList.add("win");
  }else if (judge === "負け") {
    result.classList.add("lose");

  } else if (judge === "あいこ") {
    result.classList.add("draw");
  }

}


const cheats = document.getElementById("cheatMode");
let cheatModes = false;

cheats.addEventListener("click", () => {
  cheatModes = !cheatModes; // true / false を反転

  if (cheatModes) {
    document.body.classList.add("cheat-active");
  } else {
    document.body.classList.remove("cheat-active");
  }

  console.log(cheatModes);
});