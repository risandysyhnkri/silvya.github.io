// ===============================
// GLOBAL MUSIC SYSTEM
// ===============================

const audio = new Audio("assets/music/romantic.mp3");

// SETTINGS
audio.loop = true;
audio.volume = 0.5;

// LOAD LAST POSITION
const savedTime = localStorage.getItem("musicTime");

if (savedTime) {
    audio.currentTime = savedTime;
}

// LOAD PLAY STATUS
const musicPlaying = localStorage.getItem("musicPlaying");

// AUTO PLAY AFTER USER INTERACTION
document.addEventListener("click", () => {

    if (musicPlaying !== "false") {
        audio.play();

        playPauseBtn.innerHTML = "⏸️";

        isPlaying = true;
    }

}, { once: true });

// SAVE MUSIC POSITION
window.addEventListener("beforeunload", () => {

    localStorage.setItem("musicTime", audio.currentTime);

});

// ===============================
// MUSIC CONTROLS
// ===============================

let isPlaying = false;

const playPauseBtn = document.getElementById("play-pause");
const volumeControl = document.getElementById("volume");

// PLAY / PAUSE
playPauseBtn.addEventListener("click", () => {

    if (isPlaying) {

        audio.pause();

        playPauseBtn.innerHTML = "▶️";

        localStorage.setItem("musicPlaying", "false");

    } else {

        audio.play();

        playPauseBtn.innerHTML = "⏸️";

        localStorage.setItem("musicPlaying", "true");
    }

    isPlaying = !isPlaying;

});

// VOLUME
volumeControl.addEventListener("input", () => {

    audio.volume = volumeControl.value;

});

// ===============================
// SMOOTH FADE IN
// ===============================

audio.volume = 0;

function fadeInAudio() {

    let volume = 0;

    const fade = setInterval(() => {

        if (volume < 0.5) {

            volume += 0.05;

            audio.volume = volume;

        } else {

            clearInterval(fade);

        }

    }, 300);

}

document.addEventListener("click", () => {

    if (!isPlaying) {

        audio.play();

        fadeInAudio();

        isPlaying = true;

    }

}, { once: true });