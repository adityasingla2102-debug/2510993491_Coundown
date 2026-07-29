let time = 60;
let countdown;
const totalTime = 60;
const start = document.getElementById("btn");
const reset = document.getElementById("reset");
const timer = document.getElementById("timer");
const song = document.getElementById("song");
const progress = document.getElementById("progress-bar");
start.addEventListener("click", function () {
    clearInterval(countdown);
    countdown = setInterval(function () {
        let minutes = Math.floor(time / 60);
        let seconds = time % 60;
        if (seconds < 10) {
            seconds = "0" + seconds;
        }
        timer.innerHTML = minutes + ":" + seconds;
        progress.style.width = (time / totalTime) * 100 + "%";
        if (time <= 0) {
            clearInterval(countdown);
            timer.innerHTML = "0:00";
            progress.style.width = "0%";
            song.play();
        }
        time--;
    }, 1000);
});
reset.addEventListener("click", function () {
    clearInterval(countdown);
    time = totalTime;
    timer.innerHTML = "1:00";
    progress.style.width = "100%";
    song.pause();
    song.currentTime = 0;
});