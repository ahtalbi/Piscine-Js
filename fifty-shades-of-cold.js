import { colors } from "./fifty-shades-of-cold.data.js";

export function generateClasses() {
    let st = document.createElement("style");
    for (let v of colors) {
        st.textContent += `.${v} { background: ${v} }\n`
    }
    document.head.appendChild(st);
}

export function generateColdShades() {
    for (let v of colors) {
        if (/aqua|blue|turquoise|green|cyan|navy|purple/.test(v)) {
            let div = document.createElement("div");
            div.classList.add(v);
            div.textContent = v;
            document.body.appendChild(div);
        }
    }
}

export function choseShade(c) {
    const divs = document.querySelectorAll("div");
    divs.forEach(div => {
        div.className = c;
    })
}