import { places } from "./where-do-we-go.data.js";

function dtD(dms) {
    const parts = dms.match(/(\d+)°(\d+)'([\d.]+)"([NS])/);
    if (!parts) return 0;
    let deg = parseFloat(parts[1]);
    let min = parseFloat(parts[2]);
    let sec = parseFloat(parts[3]);
    let direction = parts[4];
    let decimal = deg + min / 60 + sec / 3600;
    if (direction === "S") decimal = -decimal;
    return decimal;
}

export function explore() {
    const sorted = [...places];
    for (let i = 0; i < sorted.length - 1; i++) {
        for (let j = 0; j < sorted.length - 1 - i; j++) {
            if (dtD(sorted[j].coordinates) < dtD(sorted[j + 1].coordinates)) {
                [sorted[j], sorted[j + 1]] = [sorted[j + 1], sorted[j]];
            }
        }
    }

    sorted.forEach(p => {
        const s = document.createElement("section");
        s.style.height = "100vh";
        const imageLoc = p.name.toLowerCase().split(',')[0].split(' ').join('-');
        s.style.background = `URL('./where-do-we-go_images/${imageLoc}.jpg')`;

        s.dataset.name = p.name;
        s.dataset.coordinates = p.coordinates;
        s.dataset.color = p.color;
        document.body.appendChild(s);
    });

    const loc = document.createElement("a");
    loc.className = "location";
    loc.style.position = "fixed";
    loc.style.top = "50%";
    loc.style.left = "50%";
    loc.style.transform = "translate(-50%, -50%)";
    loc.style.textAlign = "center";
    loc.target = "_blank";
    document.body.appendChild(loc);

    const compass = document.createElement("div");
    compass.className = "direction";
    compass.style.position = "fixed";
    compass.style.top = "10px";
    compass.style.right = "10px";
    compass.style.fontSize = "2rem";
    document.body.appendChild(compass);

    let lastY = window.scrollY;
    function update() {
        const mid = window.innerHeight / 2;
        let curr = sorted[0];

        document.querySelectorAll("section").forEach(s => {
            const r = s.getBoundingClientRect();
            if (r.top <= mid && r.bottom >= mid) curr = s.dataset;
        });

        const coordText = curr.coordinates;
        loc.textContent = `${curr.name}\n${coordText}`;
        loc.style.color = curr.color;
        loc.href = `https://www.google.com/maps?q=${coordText.split(' ').map(encodeURIComponent).join('+')}`;
        compass.textContent = window.scrollY > lastY ? "S" : "N";
        lastY = window.scrollY;
    }

    window.addEventListener("scroll", update);
    update();
}