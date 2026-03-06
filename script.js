let jumlahKlik = 0;
let ModeIreng = false;

function tambahKlik() {
    jumlahKlik++;
    document.getElementById("counter").textContent = 
        "Klik: " + jumlahKlik;
}

function toggleMode() {
    document.body.classList.toggle("Ireng");
    ModeIreng = !ModeIreng;
}

const escapeBtn = document.getElementById("escapeBtn");
escapeBtn.addEventListener("mouseover", function () {
    const area = document.querySelector(".game-area");

    const maxX = area.clientWidth - escapeBtn.offsetWidth;
    const maxY = area.clientWidth - escapeBtn.offsetHeight;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    escapeBtn.style.position = "absolute";
    escapeBtn.style.left = randomX + "px";
    escapeBtn.style.top = randomY + "px";

});