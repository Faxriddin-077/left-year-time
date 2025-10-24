function updateCountdown() {
  const now = new Date();
  const newYear = new Date(now.getFullYear() + 1, 0, 1);
  const startOfYear = new Date(now.getFullYear(), 0, 1);
  const totalYearTime = newYear - startOfYear;
  const elapsedTime = now - startOfYear;
  const remainingTime = newYear - now;

  const days = Math.floor(remainingTime / (1000 * 60 * 60 * 24));
  const hours = Math.floor((remainingTime / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((remainingTime / (1000 * 60)) % 60);
  const seconds = Math.floor((remainingTime / 1000) % 60);

  document.getElementById("days").textContent = days;
  document.getElementById("hours").textContent = hours;
  document.getElementById("minutes").textContent = minutes;
  document.getElementById("seconds").textContent = seconds;

  const percent = (elapsedTime / totalYearTime) * 100;
document.getElementById("progressFill").style.width = percent.toFixed(1) + "%";

}

setInterval(updateCountdown, 1000);
updateCountdown();

// Qor animatsiyasi
const canvas = document.getElementById("snowCanvas");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let snowflakes = [];

function createSnowflakes() {
  for (let i = 0; i < 100; i++) {
    snowflakes.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 4 + 1,
      speed: Math.random() * 1 + 0.5
    });
  }
}

function drawSnowflakes() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "white";
  ctx.beginPath();
  for (let flake of snowflakes) {
    ctx.moveTo(flake.x, flake.y);
    ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
  }
  ctx.fill();
  moveSnowflakes();
}

function moveSnowflakes() {
  for (let flake of snowflakes) {
    flake.y += flake.speed;
    if (flake.y > canvas.height) {
      flake.y = 0;
      flake.x = Math.random() * canvas.width;
    }
  }
}

createSnowflakes();
setInterval(drawSnowflakes, 30);

// Tilak va salyut
function submitWish() {
  const wish = document.getElementById("wishInput").value;
  if (wish.trim() !== "") {
    launchLayeredBalloons(10); // 10 ta shar
    document.getElementById("wishInput").value = "";
  }
}

function launchLayeredBalloons(count) {
  const screenWidth = window.innerWidth;
  const spacing = screenWidth / (count + 1);

  for (let i = 0; i < count; i++) {
    const balloon = document.createElement("div");
    balloon.className = "balloon";

    // Tartibli joylashuv
    const leftPosition = spacing * (i + 1);
    balloon.style.left = `${leftPosition}px`;
    balloon.style.bottom = "0px";

    // Rang
    const color = getRandomColor();
    balloon.style.setProperty('--color', color);

    // Har xil duration: oldindagi sharlar tezroq, orqadagilar sekinroq
    const duration = (i % 2 === 0) ? "3s" : "4.2s";
    balloon.style.setProperty('--duration', duration);

    document.body.appendChild(balloon);
    setTimeout(() => balloon.remove(), 4500);
  }
}



function getRandomColor() {
  const colors = [
    "#ff4d4d", "#00ffcc", "#ffff66", "#ff66ff",
    "#66ccff", "#ff9933", "#ff3399", "#33ff99",
    "#ffcc00", "#66ff66"
  ];
  return colors[Math.floor(Math.random() * colors.length)];
}


// Iqtiboslar aylanishi
const quotes = [
  "Har lahza yangi imkoniyatdir.",
  "Bugun qilgan ishing — ertangi kuningdir.",
  "Yil tugaydi, lekin orzular davom etadi.",
  "O'zingga ishon — bu eng katta kuch.",
  "Kichik qadamlar katta o'zgarishlarga olib keladi.",
  "Har kun — yangi sahifa.",
  "Orzularni yoz, ularga ishon, va harakat qil.",
  "Yil tugashi — yangi boshlanish uchun imkon.",
  "Vaqt — eng qimmatli boylikdir.",
  "Bugun boshlash — eng yaxshi qaror."
];

function rotateQuotes() {
  const quoteBox = document.getElementById("quoteBox");
  if (!quoteBox) {
    console.error("❌ quoteBox elementi topilmadi!");
    return;
  }

  let index = 0;
  quoteBox.textContent = quotes[index]; // boshlang‘ich iqtibos

  setInterval(() => {
    index = (index + 1) % quotes.length;
    quoteBox.textContent = quotes[index];
  }, 3000);
}

// Sahifa to‘liq yuklangach chaqirish
window.addEventListener("load", rotateQuotes);
