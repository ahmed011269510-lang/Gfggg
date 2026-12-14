// ================= CONFIGURATION =================
const CORRECT_PASSWORD = "11/10/2025";

const lockScreen = document.getElementById("lock-screen");
const mainContent = document.getElementById("main-content");
const passwordInput = document.getElementById("password-input");
const unlockBtn = document.getElementById("unlock-btn");
const errorMsg = document.getElementById("error-msg");

// Unlock Logic
function checkPassword() {
  const entered = passwordInput.value.trim();
  if (entered === CORRECT_PASSWORD) {
    lockScreen.classList.add("unlocked");
    setTimeout(() => {
      lockScreen.style.display = "none";
      mainContent.classList.add("visible");
      startSnow();
    }, 700);
  } else {
    passwordInput.classList.add("shake");
    errorMsg.style.opacity = "1";
    setTimeout(() => {
      passwordInput.classList.remove("shake");
    }, 450);
  }
}

unlockBtn.addEventListener("click", checkPassword);
passwordInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") checkPassword();
});

// ================= VINYL MUSIC PLAYER =================
const vinylPlayer = document.getElementById("vinyl-player");
const vinylDisc = document.getElementById("vinyl-disc");
const playStatus = document.getElementById("play-status");
const musicHint = document.getElementById("music-hint");
const bgMusic = document.getElementById("bg-music");

let audioCtx = null;
let chimeInterval = null;
let isPlaying = false;

function playMusicBoxNotes() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  const notes = [523.25, 659.25, 783.99, 1046.50, 783.99, 659.25];
  let idx = 0;

  chimeInterval = setInterval(() => {
    if (!isPlaying) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(notes[idx % notes.length], audioCtx.currentTime);

    gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 1.2);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 1.2);
    idx++;
  }, 650);
}

vinylPlayer.addEventListener("click", () => {
  isPlaying = !isPlaying;
  if (isPlaying) {
    vinylDisc.classList.add("playing");
    playStatus.textContent = "❚❚";
    musicHint.textContent = "Playing our song...";
    bgMusic.play().catch(() => {
      playMusicBoxNotes();
    });
  } else {
    vinylDisc.classList.remove("playing");
    playStatus.textContent = "▶";
    musicHint.textContent = "Paused";
    bgMusic.pause();
    clearInterval(chimeInterval);
  }
});

// ================= SECRET GIFT BOX =================
const giftBox = document.getElementById("gift-box");
const secretLetter = document.getElementById("secret-letter");
const tapHint = document.getElementById("tap-hint");

giftBox.addEventListener("click", () => {
  secretLetter.classList.add("revealed");
  tapHint.textContent = "OPENED ❤️";
  secretLetter.scrollIntoView({ behavior: "smooth", block: "center" });
});

// ================= SUBTLE SNOW EFFECT =================
function startSnow() {
  const flakes = ["❄", "✦", "•"];
  for (let i = 0; i < 22; i++) {
    const flake = document.createElement("div");
    flake.className = "snowflake";
    flake.textContent = flakes[i % flakes.length];
    flake.style.left = Math.random() * 100 + "vw";
    flake.style.animationDuration = (Math.random() * 5 + 6) + "s";
    flake.style.animationDelay = (Math.random() * 5) + "s";
    flake.style.fontSize = (Math.random() * 10 + 10) + "px";
    document.body.appendChild(flake);
  }
}