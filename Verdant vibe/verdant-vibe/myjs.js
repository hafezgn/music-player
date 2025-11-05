const tracks = [
  {
    title: "Golden Hour",
    artist: "Aurora Vale",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    art: "https://picsum.photos/seed/album1/200/200",
  },
  {
    title: "Cityscape",
    artist: "Horizon Drive",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    art: "https://picsum.photos/seed/album2/200/200",
  },
  {
    title: "Electric Storm",
    artist: "Lumina Night",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    art: "https://picsum.photos/seed/album3/200/200",
  },
  {
    title: "Moonlight Sonata",
    artist: "Nova Spire",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    art: "https://picsum.photos/seed/album4/200/200",
  },
]; 


const trackListEl = document.getElementById("track-list");
const queueListEl = document.getElementById("queue-list");
const audio = document.getElementById("audio");
const playPauseBtn = document.getElementById("play-pause");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const seek = document.getElementById("seek");
const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");
const volumeEl = document.getElementById("volume");

let queue = [...tracks];
let index = 0;

function formatTime(s) {
  const min = Math.floor(s / 60);
  const sec = Math.floor(s % 60).toString().padStart(2, "0");
  return `${min}:${sec} `;

}

function loadTrack(i) {
  index = i;
  audio.src = queue[i].src;
  audio.load();
}

let currentTrackIndex = null; // keep track of which track is playing

function renderTracks() {
  trackListEl.innerHTML = "";

  const fragment = document.createDocumentFragment();

  tracks.forEach((t, i) => {
    const el = document.createElement("div");
    el.className = "track";
    el.setAttribute("role", "button");
    el.tabIndex = 0;

    const img = document.createElement("img");
    img.src = t.art;
    img.alt = `${t.title} cover art`;
    img.className = "track-art"; // ✅ added

    const textWrap = document.createElement("div");
    const title = document.createElement("b");
    title.textContent = t.title;
    const artist = document.createElement("small");
    artist.textContent = t.artist;

    textWrap.appendChild(title);
    textWrap.appendChild(document.createElement("br"));
    textWrap.appendChild(artist);

    el.appendChild(img);
    el.appendChild(textWrap); 

    // Toggle play/pause when clicked
    el.addEventListener("click", () => {
      if (currentTrackIndex === i) {
        if (audio.paused) {
          audio.play();
        } else {
          audio.pause();
        }
      } else {
        currentTrackIndex = i;
        loadTrack(i); 
        audio.play();
        
      }
    });

    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        el.click();
      }
    });

    fragment.appendChild(el);
  });

  trackListEl.appendChild(fragment);
}

function renderQueue() {
  queueListEl.innerHTML = "";

  const fragment = document.createDocumentFragment();

  queue.forEach((t, i) => {
    const el = document.createElement("div");
    el.className = "track";

    const img = document.createElement("img");
    img.src = t.art;
    img.alt = `${t.title} cover art`;
    img.className = "track-art"; // ✅ added

    const textWrap = document.createElement("div");
    const title = document.createElement("b");
    title.textContent = t.title;
    const artist = document.createElement("small");
    artist.textContent = t.artist;

    textWrap.appendChild(title);
    textWrap.appendChild(document.createElement("br"));
    textWrap.appendChild(artist);

    el.appendChild(img);
    el.appendChild(textWrap);

    el.addEventListener("click", () => {
      loadTrack(i);
      audio.play();
    });

    fragment.appendChild(el);
  });

  queueListEl.appendChild(fragment);
}

document.getElementById("ForYou").addEventListener("click", function(){

  alert("not done yet!!")
})





audio.addEventListener("loadedmetadata", () => {
  seek.max = audio.duration;
  durationEl.textContent = formatTime(audio.duration);
});

audio.addEventListener("timeupdate", () => {
  seek.value = audio.currentTime;
  currentTimeEl.textContent = formatTime(audio.currentTime);
});

playPauseBtn.onclick = () => {
  if (audio.paused) {
    audio.play();
    playPauseBtn.textContent = "⏸";
  } else {
    audio.pause();
    playPauseBtn.textContent ="resume";
  }
};

prevBtn.onclick = () => {
  index = (index - 1 + queue.length) % queue.length;
  loadTrack(index);
  audio.play();
};

nextBtn.onclick = () => {
  index = (index + 1) % queue.length;
  loadTrack(index);
  audio.play();
};

seek.oninput = () => {
  audio.currentTime = seek.value;
};

volumeEl.oninput = () => {
  audio.volume = volumeEl.value;
};

// init
renderTracks();
renderQueue();
loadTrack(0);
audio.play();
 
const aaudio = document.getElementById("audio");
const muteBtn = document.getElementById("mute-toggle");
const volumeSlider = document.getElementById("volume");

let lastVolume = volumeSlider.value; // remember last volume before mute

muteBtn.addEventListener("click", () => {
  if (audio.muted || audio.volume === 0) {
    audio.muted = false;
    audio.volume = lastVolume;
    volumeSlider.value = lastVolume;
    muteBtn.textContent = "🔊"; // unmuted
  } else {
    audio.muted = true;
    lastVolume = volumeSlider.value;
    audio.volume = 0;
    volumeSlider.value = 0;
    muteBtn.textContent = "🔇"; // muted
  }
});

// Keep mute/unmute in sync if user drags slider
volumeSlider.addEventListener("input", () => {
  audio.volume = volumeSlider.value;
  if (audio.volume == 0) {
    muteBtn.textContent = "🔇";
  } else {
    muteBtn.textContent = "🔊";
    lastVolume = volumeSlider.value;
  }
}); 
