export function generateLetters() {
    let fz = 11, fw = 300 ;
    let letters = "abcdefghijklmnopqrstuvwxyz".toUpperCase();
    for (let i = 1; i <= 120; i++) {
        if (i === 39) fw = 400;
        if (i === 79) fw = 600;
        let div = document.createElement("div");
        div.textContent = letters[Math.floor(Math.random() * 26)];
        div.style.fontSize = `${fz}px`;
        div.style.fontWeight = `${fw}`;
        document.body.appendChild(div);
        fz++;
    }
}