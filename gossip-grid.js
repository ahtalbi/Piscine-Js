import { gossips } from "./gossip-grid.data.js";

export function grid() {
    const ranges = document.createElement("div");
    ranges.className = "ranges";
    [
        { id: "width", min: 200, max: 800 },
        { id: "fontSize", min: 20, max: 40 },
        { id: "background", min: 20, max: 75 }
    ].forEach(conf => {
        const inp = document.createElement("input");
        inp.type = "range";
        inp.className = "range";
        inp.id = conf.id;
        inp.min = conf.min;
        inp.max = conf.max;
        ranges.appendChild(inp);
    });

    document.body.appendChild(ranges);

    document.getElementById("width").addEventListener("input", (e) => {
        let value = e.target.value + "px";
        document.querySelectorAll(".gossip").forEach(card => {
            card.style.width = value;
        });
    });

    document.getElementById("fontSize").addEventListener("input", (e) => {
        let value = e.target.value + "px";
        document.querySelectorAll(".gossip").forEach(card => {
            card.style.fontSize = value;
        });
    });

    document.getElementById("background").addEventListener("input", (e) => {
        let value = e.target.value;
        document.querySelectorAll(".gossip").forEach(card => {
            card.style.background = `hsl(280, 49.8%, ${value}%)`;
        });
    });

    const form = document.createElement("form");
    form.className = "gossip";

    let textaera = document.createElement("textarea");
    const buttonSubmit = document.createElement("button");
    buttonSubmit.setAttribute("type", "submit");
    buttonSubmit.textContent = "Share gossip!";
    buttonSubmit.addEventListener("click", (e) => {
        e.preventDefault();
        const div = document.createElement("div");
        div.className = "gossip";
        div.textContent = textaera.value;
        textaera.value = "";
        document.body.insertBefore(div, form.nextSibling);
    })

    form.appendChild(textaera);
    form.appendChild(buttonSubmit);
    document.body.appendChild(form);

    gossips.forEach((gosip) => {
        const div = document.createElement("div");
        div.className = "gossip";
        div.textContent = gosip;
        document.body.appendChild(div);
    })
}