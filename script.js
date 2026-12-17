"use strict";

const songs = [
  {
    title: "Golden Hour",
    artist: "Mira Sol",
    album: "Soft Places",
    src: "assets/music/song1.wav",
    cover: "assets/images/cover1.svg",
    duration: 0
  },
  {
    title: "Blue on Blue",
    artist: "The Slow North",
    album: "Open Skies",
    src: "assets/music/song2.wav",
    cover: "assets/images/cover2.svg",
    duration: 0
  },
  {
    title: "After the Rain",
    artist: "June Wilder",
    album: "Somewhere Quiet",
    src: "assets/music/song3.wav",
    cover: "assets/images/cover3.svg",
    duration: 0
  },
  {
    title: "Neon Palms",
    artist: "Tide Arcade",
    album: "Electric Coast",
    src: "assets/music/song4.wav",
    cover: "assets/images/cover4.svg",
    duration: 0
  },
  {
    title: "Petal Rain",
    artist: "Aster Vale",
    album: "Garden After Dark",
    src: "assets/music/song5.wav",
    cover: "assets/images/cover5.svg",
    duration: 0
  },
  {
    title: "City in Bloom",
    artist: "Low Season",
    album: "Window Seat",
    src: "assets/music/song6.wav",
    cover: "assets/images/cover6.svg",
    duration: 0
  },
  {
    title: "Velvet Sky",
    artist: "Milo June",
    album: "Blue at Dusk",
    src: "assets/music/song7.wav",
    cover: "assets/images/cover7.svg",
    duration: 0
  },
  {
    title: "Amber Lines",
    artist: "Sunday Radio",
    album: "Familiar Places",
    src: "assets/music/song8.wav",
    cover: "assets/images/cover8.svg",
    duration: 0
  },
  {
    title: "Little Constellations",
    artist: "Northbound",
    album: "Night Letters",
    src: "assets/music/song9.wav",
    cover: "assets/images/cover9.svg",
    duration: 0
  }
];

const audio = document.querySelector("#audio");
const playButton = document.querySelector("#play-button");
const previousButton = document.querySelector("#previous-button");
const nextButton = document.querySelector("#next-button");
const stopButton = document.querySelector("#stop-button");
const shuffleButton = document.querySelector("#shuffle-button");
const repeatButton = document.querySelector("#repeat-button");
const progressSlider = document.querySelector("#progress-slider");
const volumeSlider = document.querySelector("#volume-slider");
const muteButton = document.querySelector("#mute-button");
const playlist = document.querySelector("#playlist");
const searchInput = document.querySelector("#search-input");
const emptyState = document.querySelector("#empty-state");
const toast = document.querySelector("#toast");

let currentIndex = 0;
let isShuffle = false;
let repeatMode = 0;
let lastVolume = Number(volumeSlider.value);
let toastTimer;

audio.volume = lastVolume;

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const minutes = Math.floor(seconds / 60);
  const remainder = Math.floor(seconds % 60).toString().padStart(2, "0");
  return `${minutes}:${remainder}`;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 2800);
}

function renderPlaylist(filter = "") {
  const query = filter.trim().toLocaleLowerCase();
  const visibleSongs = songs
    .map((song, index) => ({ song, index }))
    .filter(({ song }) => `${song.title} ${song.artist} ${song.album}`.toLocaleLowerCase().includes(query));

  playlist.replaceChildren();
  emptyState.hidden = visibleSongs.length > 0;

  visibleSongs.forEach(({ song, index }) => {
    const row = document.createElement("div");
    row.className = `track-row${index === currentIndex ? " active" : ""}${index === currentIndex && !audio.paused ? " is-playing" : ""}`;
    row.setAttribute("role", "listitem");
    row.setAttribute("tabindex", "0");
    row.setAttribute("aria-label", `${song.title} by ${song.artist}${index === currentIndex ? ", currently selected" : ""}`);
    row.innerHTML = `
      <span class="track-number"><span class="track-number-value">${String(index + 1).padStart(2, "0")}</span><svg class="track-play-indicator" viewBox="0 0 24 24" aria-hidden="true"><path d="m8 5 11 7-11 7z"/></svg></span>
      <span class="track-title-cell">
        <img class="track-cover" src="${song.cover}" alt="" loading="lazy">
        <span class="track-copy"><span class="track-title">${song.title}</span><span class="track-artist">${song.artist}</span></span>
      </span>
      <span class="track-album">${song.album}</span>
      <span class="track-duration">${song.duration ? formatTime(song.duration) : "--:--"}</span>
      <span class="track-more" aria-hidden="true">···</span>`;
    row.addEventListener("click", () => loadSong(index, true));
    row.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        loadSong(index, true);
      }
    });
    playlist.append(row);
  });
}

function updateSongDetails() {
  const song = songs[currentIndex];
  document.querySelector("#featured-title").textContent = song.title;
  document.querySelector("#featured-artist").textContent = song.artist;
  document.querySelector("#featured-art").src = song.cover;
  document.querySelector("#featured-art").alt = `${song.title} album artwork`;
  document.querySelector("#player-title").textContent = song.title;
  document.querySelector("#player-artist").textContent = song.artist;
  document.querySelector("#player-art").src = song.cover;
  document.querySelector("#player-art").alt = `${song.title} album artwork`;
  document.querySelector("#duration").textContent = song.duration ? formatTime(song.duration) : "0:00";
  renderPlaylist(searchInput.value);
}

function setPlaying(isPlaying) {
  document.body.classList.toggle("is-playing", isPlaying);
  playButton.classList.toggle("is-playing", isPlaying);
  playButton.setAttribute("aria-label", isPlaying ? "Pause" : "Play");
  playButton.title = isPlaying ? "Pause (Space)" : "Play (Space)";
  renderPlaylist(searchInput.value);
}

async function playAudio() {
  try {
    await audio.play();
    setPlaying(true);
  } catch (error) {
    setPlaying(false);
    if (error.name === "NotAllowedError") {
      showToast("Playback was blocked by your browser. Press play to try again.");
    } else {
      showToast("This track could not be played. Try another song.");
      console.error("Audio playback failed:", error);
    }
  }
}

function loadSong(index, autoplay = false) {
  currentIndex = (index + songs.length) % songs.length;
  const song = songs[currentIndex];
  audio.src = song.src;
  audio.load();
  updateSongDetails();
  document.querySelector("#current-time").textContent = "0:00";
  progressSlider.value = "0";
  progressSlider.style.setProperty("--range-progress", "0%");
  setPlaying(false);
  if (autoplay) playAudio();
}

function nextSong() {
  if (isShuffle && songs.length > 1) {
    let nextIndex = currentIndex;
    while (nextIndex === currentIndex) nextIndex = Math.floor(Math.random() * songs.length);
    loadSong(nextIndex, true);
    return;
  }
  loadSong((currentIndex + 1) % songs.length, true);
}

function previousSong() {
  if (audio.currentTime > 3) {
    audio.currentTime = 0;
    return;
  }
  loadSong((currentIndex - 1 + songs.length) % songs.length, true);
}

function updateRange(range) {
  const min = Number(range.min);
  const max = Number(range.max);
  const value = Number(range.value);
  const percent = max > min ? ((value - min) / (max - min)) * 100 : 0;
  range.style.setProperty("--range-progress", `${percent}%`);
}

playButton.addEventListener("click", () => {
  if (audio.paused) playAudio();
  else audio.pause();
});
document.querySelector("#featured-play").addEventListener("click", () => {
  if (currentIndex === 0 && !audio.paused) audio.pause();
  else loadSong(0, true);
});
previousButton.addEventListener("click", previousSong);
nextButton.addEventListener("click", nextSong);
stopButton.addEventListener("click", () => {
  audio.pause();
  audio.currentTime = 0;
  document.querySelector("#current-time").textContent = "0:00";
  progressSlider.value = "0";
  updateRange(progressSlider);
});
shuffleButton.addEventListener("click", () => {
  isShuffle = !isShuffle;
  shuffleButton.setAttribute("aria-pressed", String(isShuffle));
  shuffleButton.setAttribute("aria-label", `Shuffle ${isShuffle ? "on" : "off"}`);
  showToast(`Shuffle ${isShuffle ? "on" : "off"}`);
});
repeatButton.addEventListener("click", () => {
  repeatMode = (repeatMode + 1) % 3;
  const labels = ["Repeat off", "Repeat all", "Repeat one"];
  repeatButton.setAttribute("aria-label", labels[repeatMode]);
  repeatButton.setAttribute("aria-pressed", String(repeatMode !== 0));
  audio.loop = repeatMode === 2;
  showToast(labels[repeatMode]);
});
progressSlider.addEventListener("input", () => {
  updateRange(progressSlider);
  if (Number.isFinite(audio.duration) && audio.duration > 0) {
    audio.currentTime = (Number(progressSlider.value) / Number(progressSlider.max)) * audio.duration;
  }
});
volumeSlider.addEventListener("input", () => {
  audio.volume = Number(volumeSlider.value);
  if (audio.volume > 0) lastVolume = audio.volume;
  audio.muted = audio.volume === 0;
  updateRange(volumeSlider);
  muteButton.classList.toggle("is-muted", audio.muted);
  muteButton.setAttribute("aria-label", audio.muted ? "Unmute" : "Mute");
});
muteButton.addEventListener("click", () => {
  if (audio.muted || audio.volume === 0) {
    audio.muted = false;
    audio.volume = lastVolume || 0.72;
    volumeSlider.value = String(audio.volume);
  } else {
    lastVolume = audio.volume;
    audio.muted = true;
  }
  muteButton.classList.toggle("is-muted", audio.muted);
  muteButton.setAttribute("aria-label", audio.muted ? "Unmute" : "Mute");
  updateRange(volumeSlider);
});
searchInput.addEventListener("input", () => renderPlaylist(searchInput.value));
document.querySelector("#library-link").addEventListener("click", () => {
  document.querySelector("#playlist-section").scrollIntoView({ behavior: "smooth" });
});
document.querySelector("#mix-link").addEventListener("click", () => {
  isShuffle = true;
  shuffleButton.setAttribute("aria-pressed", "true");
  shuffleButton.setAttribute("aria-label", "Shuffle on");
  showToast("Night drive mix is ready to shuffle");
  nextSong();
});
document.querySelector("#focus-link").addEventListener("click", () => loadSong(2, true));
document.querySelector("#favorite-button").addEventListener("click", (event) => {
  const button = event.currentTarget;
  const active = button.getAttribute("aria-pressed") !== "true";
  button.setAttribute("aria-pressed", String(active));
  button.textContent = active ? "♥" : "♡";
  showToast(active ? "Added to your favorites" : "Removed from your favorites");
});

audio.addEventListener("play", () => setPlaying(true));
audio.addEventListener("pause", () => setPlaying(false));
audio.addEventListener("timeupdate", () => {
  if (!Number.isFinite(audio.duration) || audio.duration <= 0) return;
  document.querySelector("#current-time").textContent = formatTime(audio.currentTime);
  progressSlider.value = String(Math.round((audio.currentTime / audio.duration) * Number(progressSlider.max)));
  updateRange(progressSlider);
});
audio.addEventListener("loadedmetadata", () => {
  if (!Number.isFinite(audio.duration)) return;
  songs[currentIndex].duration = audio.duration;
  document.querySelector("#duration").textContent = formatTime(audio.duration);
  renderPlaylist(searchInput.value);
});
audio.addEventListener("ended", () => {
  if (repeatMode === 2) return;
  if (repeatMode === 1 || currentIndex < songs.length - 1 || isShuffle) nextSong();
  else {
    audio.currentTime = 0;
    setPlaying(false);
  }
});
audio.addEventListener("error", () => {
  if (audio.error && audio.error.code !== MediaError.MEDIA_ERR_ABORTED) {
    setPlaying(false);
    showToast(`Couldn't load “${songs[currentIndex].title}”. Check the local audio file and try again.`);
    console.error(`Audio failed to load: ${songs[currentIndex].src}`, audio.error);
  }
});

document.addEventListener("keydown", (event) => {
  const target = event.target;
  const isTyping = target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement || target.isContentEditable;
  if (isTyping || event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.code === "Space") {
    event.preventDefault();
    if (audio.paused) playAudio();
    else audio.pause();
  } else if (event.key.toLowerCase() === "n") nextSong();
  else if (event.key.toLowerCase() === "p") previousSong();
  else if (event.key.toLowerCase() === "m") muteButton.click();
  else if (event.key === "/") {
    event.preventDefault();
    searchInput.focus();
  } else if (event.key === "ArrowRight" && Number.isFinite(audio.duration)) {
    audio.currentTime = Math.min(audio.duration, audio.currentTime + 5);
  } else if (event.key === "ArrowLeft") {
    audio.currentTime = Math.max(0, audio.currentTime - 5);
  }
});

renderPlaylist();
loadSong(0);
updateRange(volumeSlider);
