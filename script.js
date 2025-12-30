const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const playBtn = document.getElementById("play");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");
const currentTimeEl = document.getElementById("currentTime");
const durationEl = document.getElementById("duration");
const playlistEl = document.getElementById("playlist");

const songs = [
    {
        name: "song1.mp3",
        title: "Tum Ho Toh",
        artist: "Vishal Mishra"
    },
    {
        name: "song2.mp3",
        title: "Channa Mereya",
        artist: "Arjit Singh"
    },
    {
        name: "song3.mp3",
        title: "Hawayein",
        artist: "Arjit Singh"
    },
    {
        name: "song4.mp3",
        title: "Tum Se",
        artist: "Sachin Jigar"
    },
    {
        name: "song5.mp3",
        title: "Agar Tum Sath Ho",
        artist: "Alka Yagnik"
    }
];

let songIndex = 0;

// Load song
function loadSong(song) {
    title.innerText = song.title;
    artist.innerText = song.artist;
    audio.src = `music/${song.name}`;
}

// Play / Pause
function playSong() {
    audio.play();
    playBtn.innerText = "⏸";
}

function pauseSong() {
    audio.pause();
    playBtn.innerText = "▶";
}

playBtn.addEventListener("click", () => {
    audio.paused ? playSong() : pauseSong();
});

// Next song
nextBtn.addEventListener("click", () => {
    songIndex++;
    if (songIndex >= songs.length) songIndex = 0;
    loadSong(songs[songIndex]);
    playSong();
});

// Previous song
prevBtn.addEventListener("click", () => {
    songIndex--;
    if (songIndex < 0) songIndex = songs.length - 1;
    loadSong(songs[songIndex]);
    playSong();
});

// Progress bar
audio.addEventListener("timeupdate", () => {
    progress.value = (audio.currentTime / audio.duration) * 100;

    currentTimeEl.innerText = formatTime(audio.currentTime);
    durationEl.innerText = formatTime(audio.duration);
});

progress.addEventListener("input", () => {
    audio.currentTime = (progress.value / 100) * audio.duration;
});

// Volume
volume.addEventListener("input", () => {
    audio.volume = volume.value;
});

// Autoplay next
audio.addEventListener("ended", () => {
    nextBtn.click();
});

// Playlist
songs.forEach((song, index) => {
    const li = document.createElement("li");
    li.innerText = song.title;
    li.addEventListener("click", () => {
        songIndex = index;
        loadSong(song);
        playSong();
    });
    playlistEl.appendChild(li);
});

function formatTime(time) {
    if (isNaN(time)) return "0:00";
    const min = Math.floor(time / 60);
    const sec = Math.floor(time % 60);
    return `${min}:${sec < 10 ? "0" + sec : sec}`;
}

// Initial load
loadSong(songs[songIndex]);
