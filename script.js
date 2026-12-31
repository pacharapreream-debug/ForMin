const music = document.getElementById("bgMusic");
const musicButton = document.querySelector(".music-btn");

function updateMusicButton() {
  if (!music || !musicButton) return;
  musicButton.textContent = music.paused ? "♫ เปิดเพลง" : "♫ ปิดเพลง";
}

async function toggleMusic() {
  if (!music) return;
  try {
    if (music.paused) {
      await music.play();
    } else {
      music.pause();
    }
    updateMusicButton();
  } catch (error) {
    musicButton.textContent = "แตะเพื่อเปิดเพลง ♫";
  }
}

// ลองเล่นอัตโนมัติเมื่อเข้าหน้าเว็บ แต่เบราว์เซอร์บางตัวจะบล็อกเสียง
window.addEventListener("DOMContentLoaded", async () => {
  if (!music) return;
  try {
    await music.play();
  } catch (error) {
    updateMusicButton(); // ให้ผู้ชมกดปุ่มเปิดเพลงเอง
  }
  updateMusicButton();
});



function updateLoveTimer() {
  // วันครบรอบ 02 สิงหาคม 2568
  const anniversary = new Date("2025-08-02T00:00:00+07:00");

  const now = new Date();
  let diff = Math.max(0, now - anniversary);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  diff %= 1000 * 60 * 60 * 24;

  const hours = Math.floor(diff / (1000 * 60 * 60));
  diff %= 1000 * 60 * 60;

  const minutes = Math.floor(diff / (1000 * 60));
  diff %= 1000 * 60;

  const seconds = Math.floor(diff / 1000);

  document.getElementById("days").textContent = days;
  document.getElementById("hours").textContent =
    String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent =
    String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent =
    String(seconds).padStart(2, "0");
}

updateLoveTimer();
setInterval(updateLoveTimer, 1000);