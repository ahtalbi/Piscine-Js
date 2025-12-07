function generateB(k) {
    let r, g, b;
    r = Math.floor(Math.random() * 255);
    g = Math.floor(Math.random() * 255);
    b = Math.floor(Math.random() * 255);
    return `rgb(${r},${g},${b})`
}

export function compose() {
    let seenKey = new Map();
    document.addEventListener("keydown", (k) => {
        k = k.key;
        if (k === "Backspace") document.body.lastChild.remove();
        else if (k === "Escape") document.body.textContent = "";
        else if (/[a-z]/.test(k)) {
            let col;
            col = generateB();
            if (!seenKey.has(k)) {
                seenKey.set(k, col);
            } else {
                col = seenKey.get(k);
            }
            let div = document.createElement("div");
            div.className = "note";
            div.style.backgroundColor = col;
            div.textContent = k
            document.body.appendChild(div);
        }
    })
}