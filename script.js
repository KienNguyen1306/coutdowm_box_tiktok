// Lấy giá trị timestamp từ URL, ví dụ: http://localhost:5500/index.html?time=1756442670000
const urlParams = new URLSearchParams(window.location.search);
const targetTime = parseInt(urlParams.get('time')); 
if (targetTime < 1e12) {
    targetTime *= 1000;
}
const countdownEl = document.getElementById('countdown');

function updateCountdown() {
    const now = Date.now();
    let timeLeft = targetTime - now;

    if (timeLeft <= 0) {
        countdownEl.textContent = "Rương đã mở!";
        return;
    }

    const totalSeconds = Math.floor(timeLeft / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    const milliseconds = timeLeft % 1000;

    countdownEl.textContent =
        `${minutes.toString().padStart(2,'0')}:` +
        `${seconds.toString().padStart(2,'0')}.` +
        `${milliseconds.toString().padStart(3,'0')}`;

    requestAnimationFrame(updateCountdown);
}

updateCountdown();
