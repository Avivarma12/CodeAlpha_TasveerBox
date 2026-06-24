const songs = [
{
    title: "SoundHelix Song 1",
    artist: "SoundHelix",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover: "https://picsum.photos/id/1015/400/300"
},
{
    title: "SoundHelix Song 2",
    artist: "SoundHelix",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    cover: "https://picsum.photos/id/1016/400/300"
},
{
    title: "SoundHelix Song 3",
    artist: "SoundHelix",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    cover: "https://picsum.photos/id/1018/400/300"
}
];


const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const cover = document.getElementById("cover");


const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");


const progress = document.getElementById("progress");
const volume = document.getElementById("volume");


const currentTimeEl = document.getElementById("currentTime");
const durationEl = document.getElementById("duration");


const playlist = document.getElementById("playlist");


let songIndex = 0;
let isPlaying = false;


function loadSong(song){
    title.textContent = song.title;
    artist.textContent = song.artist;
    cover.src = song.cover;
    audio.src = song.src;
}


function playSong(){
    audio.play();
    playBtn.textContent = "⏸";
    isPlaying = true;
}


function pauseSong(){
    audio.pause();
    playBtn.textContent = "▶";
    isPlaying = false;
}


playBtn.addEventListener("click",()=>{
    isPlaying ? pauseSong() : playSong();
});


function nextSong(){
    songIndex = (songIndex + 1) % songs.length;
    loadSong(songs[songIndex]);
    playSong();
}


function prevSong(){
    songIndex = (songIndex - 1 + songs.length) % songs.length;
    loadSong(songs[songIndex]);
    playSong();
}


nextBtn.addEventListener("click",nextSong);
prevBtn.addEventListener("click",prevSong);


audio.addEventListener("timeupdate",()=>{
    progress.max = audio.duration;
    progress.value = audio.currentTime;


    let currentMin = Math.floor(audio.currentTime/60);
    let currentSec = Math.floor(audio.currentTime%60);


    let durationMin = Math.floor(audio.duration/60) || 0;
    let durationSec = Math.floor(audio.duration%60) || 0;


    if(currentSec < 10) currentSec = "0"+currentSec;
    if(durationSec < 10) durationSec = "0"+durationSec;


    currentTimeEl.textContent = `${currentMin}:${currentSec}`;
    durationEl.textContent = `${durationMin}:${durationSec}`;
});


progress.addEventListener("input",()=>{
    audio.currentTime = progress.value;
});


volume.addEventListener("input",()=>{
    audio.volume = volume.value;
});


audio.addEventListener("ended",nextSong);


songs.forEach((song,index)=>{
    const li = document.createElement("li");
    li.textContent = `${song.title}`;
    li.addEventListener("click",()=>{
        songIndex = index;
        loadSong(song);
        playSong();
    });
    playlist.appendChild(li);
});


loadSong(songs[0]);


