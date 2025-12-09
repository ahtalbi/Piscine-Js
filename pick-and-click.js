export function pick() {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.style.position = "fixed";
    svg.style.top = "0";
    svg.style.left = "0";
    svg.style.width = "100%";
    svg.style.height = "100%";

    const axisX = document.createElementNS("http://www.w3.org/2000/svg", "line");
    axisX.id = "axisX";
    axisX.setAttribute("y1", "0");
    axisX.setAttribute("y2", "100%");
    axisX.setAttribute("stroke", "white");
    axisX.setAttribute("stroke-width", "1");

    const axisY = document.createElementNS("http://www.w3.org/2000/svg", "line");
    axisY.id = "axisY";
    axisY.setAttribute("x1", "0");
    axisY.setAttribute("x2", "100%");
    axisY.setAttribute("stroke", "white");
    axisY.setAttribute("stroke-width", "1");

    svg.appendChild(axisX);
    svg.appendChild(axisY);
    document.body.appendChild(svg);

    document.addEventListener("mousemove", (e) => {
        axisX.setAttribute("x1", e.clientX);
        axisX.setAttribute("x2", e.clientX);
        axisY.setAttribute("y1", e.clientY);
        axisY.setAttribute("y2", e.clientY);

        console.log(e.clientX, e.clientY);
        let hue = Math.round(e.clientX / window.innerWidth * 360);
        let saturation = "50%";
        let luminosity = Math.round(e.clientY / window.innerHeight * 100) + "%";
        // hsl part
        document.getElementsByClassName("hsl")[0]?.remove();
        let div = document.createElement("div");
        div.className = "hsl";
        div.style.position = "fixed";
        div.style.left = "50%";
        div.style.top = "50%";
        div.style.transform = "translate(-50%, -50%)";
        div.textContent = `hsl(${hue}, ${saturation}, ${luminosity})`;
        document.body.style.background = `hsl(${hue}, ${saturation}, ${luminosity})`;
        document.body.append(div);
        // hue part
        document.getElementsByClassName("hue")[0]?.remove();
        let hueDiv = document.createElement("div");
        hueDiv.className = "hue";
        hueDiv.style.position = "fixed";
        hueDiv.style.top = "10px";
        hueDiv.style.right = "10px";
        hueDiv.textContent = `hue ${hue}`;
        document.body.append(hueDiv);
        // luminosity part
        document.getElementsByClassName("luminosity")[0]?.remove();
        let lumDiv = document.createElement("div");
        lumDiv.className = "luminosity";
        lumDiv.style.position = "fixed";
        lumDiv.style.left = "10px";
        lumDiv.style.bottom = "10px";
        lumDiv.textContent = `luminosity ${luminosity}`;
        document.body.append(lumDiv);
    })

    document.addEventListener("mousedown", (e) => {
        const hslDiv = document.getElementsByClassName("hsl")[0];
        if (!hslDiv) return;
        const hslValue = hslDiv.textContent;
        navigator.clipboard.writeText(hslValue)
    })
}