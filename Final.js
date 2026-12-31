// สร้างหัวใจลอยขึ้นมา
const hearts = document.getElementById("hearts");

function createHeart() {
  const heart = document.createElement("span");

  heart.className = "heart";
  heart.textContent = ["♡", "♥", "💗", "✧"][
    Math.floor(Math.random() * 4)
  ];

  heart.style.left = Math.random() * 100 + "%";
  heart.style.fontSize = (15 + Math.random() * 20) + "px";
  heart.style.animationDuration = (5 + Math.random() * 5) + "s";

  hearts.appendChild(heart);

  setTimeout(() => heart.remove(), 10000);
}

setInterval(createHeart, 600);

// สร้างดาวระยิบระยับ
const stars = document.getElementById("stars");

for (let i = 0; i < 45; i++) {
  const star = document.createElement("span");

  star.className = "star";
  star.textContent = "✦";

  star.style.left = Math.random() * 100 + "%";
  star.style.top = Math.random() * 100 + "%";
  star.style.fontSize = (5 + Math.random() * 10) + "px";
  star.style.animationDelay = Math.random() * 3 + "s";

  stars.appendChild(star);
}