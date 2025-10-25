const songs = [
    { songName: "Birds of a Feather", artist: "Billie Eilish", filePath: "songs/1.mp3", coverPath: "covers/1.jpg", duration: "3:50" },
    { songName: "Sunsetz", artist: "Cigarettes After Sex", filePath: "songs/2.mp3", coverPath: "covers/2.jpg", duration: "3:34" },
    { songName: "Dandelions", artist: "Ruth B.", filePath: "songs/3.mp3", coverPath: "covers/3.jpg", duration: "3:53" },
    { songName: "Know How", artist: "King of Convenience, Feist", filePath: "songs/4.mp3", coverPath: "covers/4.jpg", duration: "3:58" },
    { songName: "There Is a Light That Never Goes Out", artist: "The Smiths", filePath: "songs/5.mp3", coverPath: "covers/5.jpg", duration: "4:04" }
];

let songIndex = 0;
let audioElement = new Audio(songs[0].filePath);
const masterPlay = document.getElementById('masterPlay');
const playIcon = masterPlay.querySelector('i');
const myProgressBar = document.getElementById('myProgressBar');
const currentCover = document.getElementById('currentCover');
const miniCover = document.getElementById('miniCover');
const masterSongName = document.getElementById('masterSongName');
const masterSongArtist = document.getElementById('masterSongArtist');
const currentSongTitle = document.getElementById('currentSongTitle');
const currentSongArtist = document.getElementById('currentSongArtist');
const songItemContainer = document.querySelector('.songItemContainer');
const currentTime = document.getElementById('currentTime');
const totalTime = document.getElementById('totalTime');
const volumeBar = document.getElementById('volumeBar');
const volumeIcon = document.getElementById('volumeIcon');

// Set initial volume
audioElement.volume = 0.7;

// Render songs
songs.forEach((song, i) => {
    const songItem = document.createElement('div');
    songItem.className = 'songItem';
    songItem.innerHTML = `
        <img src="${song.coverPath}" alt="${song.songName}">
        <span class="songName">${song.songName}<br><small style="color: rgba(255,255,255,0.6)">${song.artist}</small></span>
        <span class="songDuration">${song.duration}</span>
        <div class="songItemPlay" data-index="${i}">
            <i class="fa-solid fa-play"></i>
        </div>
    `;
    songItemContainer.appendChild(songItem);
});

// Format time
function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// Update UI
function updateUI() {
    const song = songs[songIndex];
    masterSongName.textContent = song.songName;
    masterSongArtist.textContent = song.artist;
    currentSongTitle.textContent = song.songName;
    currentSongArtist.textContent = song.artist;
    currentCover.src = song.coverPath;
    miniCover.src = song.coverPath;

    document.querySelectorAll('.songItem').forEach((item, i) => {
        item.classList.toggle('active', i === songIndex);
    });
}

// Play/Pause toggle
masterPlay.addEventListener('click', () => {
    if (audioElement.paused) {
        audioElement.play();
        playIcon.classList.replace('fa-play', 'fa-pause');
        currentCover.classList.add('playing');
    } else {
        audioElement.pause();
        playIcon.classList.replace('fa-pause', 'fa-play');
        currentCover.classList.remove('playing');
    }
});

// Update progress bar
audioElement.addEventListener('timeupdate', () => {
    const progress = (audioElement.currentTime / audioElement.duration) * 100;
    myProgressBar.value = progress || 0;
    currentTime.textContent = formatTime(audioElement.currentTime);
});

audioElement.addEventListener('loadedmetadata', () => {
    totalTime.textContent = formatTime(audioElement.duration);
});

// Seek
myProgressBar.addEventListener('input', () => {
    audioElement.currentTime = (myProgressBar.value * audioElement.duration) / 100;
});

// Play song from list
songItemContainer.addEventListener('click', (e) => {
    const playBtn = e.target.closest('.songItemPlay');
    if (playBtn) {
        songIndex = parseInt(playBtn.dataset.index);
        audioElement.src = songs[songIndex].filePath;
        audioElement.currentTime = 0;
        audioElement.play();
        playIcon.classList.replace('fa-play', 'fa-pause');
        currentCover.classList.add('playing');
        updateUI();
    }
});

// Next
document.getElementById('next').addEventListener('click', () => {
    songIndex = (songIndex + 1) % songs.length;
    audioElement.src = songs[songIndex].filePath;
    audioElement.currentTime = 0;
    audioElement.play();
    playIcon.classList.replace('fa-play', 'fa-pause');
    currentCover.classList.add('playing');
    updateUI();
});

// Previous
document.getElementById('previous').addEventListener('click', () => {
    songIndex = (songIndex - 1 + songs.length) % songs.length;
    audioElement.src = songs[songIndex].filePath;
    audioElement.currentTime = 0;
    audioElement.play();
    playIcon.classList.replace('fa-play', 'fa-pause');
    currentCover.classList.add('playing');
    updateUI();
});

// Volume control
volumeBar.addEventListener('input', () => {
    audioElement.volume = volumeBar.value / 100;
    updateVolumeIcon();
});

function updateVolumeIcon() {
    const vol = volumeBar.value;
    if (vol == 0) volumeIcon.className = 'fa-solid fa-volume-xmark';
    else if (vol < 50) volumeIcon.className = 'fa-solid fa-volume-low';
    else volumeIcon.className = 'fa-solid fa-volume-high';
}

volumeIcon.addEventListener('click', () => {
    if (audioElement.volume > 0) {
        audioElement.volume = 0;
        volumeBar.value = 0;
    } else {
        audioElement.volume = 0.7;
        volumeBar.value = 70;
    }
    updateVolumeIcon();
});

// Auto next song
audioElement.addEventListener('ended', () => {
    document.getElementById('next').click();
});

// Initialize
updateUI();