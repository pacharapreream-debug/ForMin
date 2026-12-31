
// ============================
// VINYL MUSIC PLAYER
// ============================

const songs = [
  {
    title: "Our Song 01",
    src : "song/m1.mp3"
  },
  {
    title: "Our Song 02",
    src: "song/m2.mp3"
  }
];

const audio = document.getElementById("audio");
const vinyl = document.getElementById("vinyl");
const playBtn = document.getElementById("play-btn");
const nextBtn = document.getElementById("next-btn");
const prevBtn = document.getElementById("prev-btn");

const songTitle = document.getElementById("song-title");
const songNumber = document.getElementById("song-number");
const progress = document.getElementById("progress");
const currentTime = document.getElementById("current-time");
const duration = document.getElementById("duration");

let songIndex = 0;

function loadSong(index) {
  audio.src = songs[index].src;
  songTitle.textContent = songs[index].title;
  songNumber.textContent =
    `Track ${String(index + 1).padStart(2, "0")} / ${songs.length}`;
  progress.value = 0;
}

function playSong() {
  audio.play().then(() => {
    vinyl.classList.add("playing");
    playBtn.textContent = "Ⅱ";
  }).catch(() => {
    alert("ไม่สามารถเล่นเพลงได้ กรุณาตรวจสอบไฟล์เพลง");
  });
}

function pauseSong() {
  audio.pause();
  vinyl.classList.remove("playing");
  playBtn.textContent = "▶";
}

playBtn.addEventListener("click", () => {
  if (audio.paused) {
    playSong();
  } else {
    pauseSong();
  }
});

nextBtn.addEventListener("click", () => {
  songIndex = (songIndex + 1) % songs.length;
  loadSong(songIndex);
  playSong();
});

prevBtn.addEventListener("click", () => {
  songIndex = (songIndex - 1 + songs.length) % songs.length;
  loadSong(songIndex);
  playSong();
});

audio.addEventListener("ended", () => {
  songIndex = (songIndex + 1) % songs.length;
  loadSong(songIndex);
  playSong();
});

function formatTime(time) {
  if (!Number.isFinite(time)) return "0:00";

  const min = Math.floor(time / 60);
  const sec = Math.floor(time % 60);

  return `${min}:${String(sec).padStart(2, "0")}`;
}

audio.addEventListener("timeupdate", () => {
  if (!audio.duration) return;

  progress.value = (audio.currentTime / audio.duration) * 100;
  currentTime.textContent = formatTime(audio.currentTime);
  duration.textContent = formatTime(audio.duration);
});

progress.addEventListener("input", () => {
  if (audio.duration) {
    audio.currentTime =
      (progress.value / 100) * audio.duration;
  }
});

loadSong(songIndex);



// ============================
// SHOOTING STAR WISH
// ============================

const wishBtn = document.getElementById("wish-btn");
const wishInput = document.getElementById("wish-input");
const wishResult = document.getElementById("wish-result");
const starContainer = document.getElementById("star-container");

if (wishBtn && wishInput && wishResult && starContainer) {

  wishBtn.addEventListener("click", function () {

    const wish = wishInput.value.trim();

    if (!wish) {
      wishResult.textContent = "เขียนคำอธิษฐานก่อนนะ 💗";
      return;
    }

    // สร้างข้อความลอย
    const message = document.createElement("div");
    message.className = "floating-wish";
    message.textContent = "♡ " + wish + " ♡";

    starContainer.appendChild(message);

    // สร้างดาวตก
    const star = document.createElement("div");
    star.className = "shooting-star";
    starContainer.appendChild(star);

    // สร้างประกายดาว
    for (let i = 0; i < 10; i++) {
      const sparkle = document.createElement("span");

      sparkle.className = "wish-sparkle";
      sparkle.textContent = "✦";
      sparkle.style.left = (10 + Math.random() * 80) + "%";
      sparkle.style.top = (10 + Math.random() * 70) + "%";
      sparkle.style.animationDelay = (Math.random() * 0.5) + "s";

      starContainer.appendChild(sparkle);

      setTimeout(() => sparkle.remove(), 7500);
    }

    wishResult.textContent =
      "🌠 คำอธิษฐานถูกส่งขึ้นไปบนท้องฟ้าแล้ว";

    wishInput.value = "";

    wishBtn.disabled = true;
    wishBtn.textContent = "ส่งคำอธิษฐานแล้ว 💗";

    setTimeout(() => {
      message.remove();
      star.remove();

      wishBtn.disabled = false;
      wishBtn.textContent = "ปล่อยดาวตก ✨";
      wishResult.textContent = "";

    }, 5500);

  });

} else {
  console.error("ไม่พบ HTML element ของระบบคำอธิษฐาน");
}