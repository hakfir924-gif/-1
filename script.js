const discounts = ["九折", "八折", "七折", "六折", "五折"];
const winningDiscount = "五折";

const resultText = document.querySelector("#resultText");
const resultNote = document.querySelector("#resultNote");
const drawButton = document.querySelector("#drawButton");
const buttonText = document.querySelector("#buttonText");
const discountStrip = document.querySelector("#discountStrip");
const todayText = document.querySelector("#todayText");
const machine = document.querySelector(".machine");

const today = new Date();
todayText.textContent = `${today.getMonth() + 1}月${today.getDate()}日专属`;

discounts.forEach((discount) => {
  const chip = document.createElement("div");
  chip.className = "discount-chip";
  chip.textContent = discount;
  chip.dataset.discount = discount;
  discountStrip.appendChild(chip);
});

const chips = [...document.querySelectorAll(".discount-chip")];

function setActiveDiscount(discount) {
  chips.forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.discount === discount);
  });
}

function drawLottery() {
  drawButton.disabled = true;
  buttonText.textContent = "抽奖中";
  resultNote.textContent = "幸运正在靠近";
  machine.classList.add("is-spinning");

  let tick = 0;
  const spinTimer = window.setInterval(() => {
    const current = discounts[tick % discounts.length];
    resultText.textContent = current;
    setActiveDiscount(current);
    tick += 1;
  }, 90);

  window.setTimeout(() => {
    window.clearInterval(spinTimer);
    resultText.textContent = winningDiscount;
    resultNote.textContent = "恭喜抽中今日五折";
    setActiveDiscount(winningDiscount);
    machine.classList.remove("is-spinning");
    buttonText.textContent = "再抽一次";
    drawButton.disabled = false;
  }, 2200);
}

setActiveDiscount("");
drawButton.addEventListener("click", drawLottery);
