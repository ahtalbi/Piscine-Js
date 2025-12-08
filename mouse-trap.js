let inside = false;


export function createCircle() {
    document.addEventListener("mousedown", (e) => {
        const div = document.createElement("div");
        div.className = "circle";
        div.style.backgroundColor = inside ? "var(--purple)" : "white";
        div.style.position = "absolute";
        div.style.transform = "translate(-50%, -50%)";
        div.style.left = e.clientX + "px";
        div.style.top = e.clientY + "px";
        document.body.append(div);
        inside = false;
    });
}

export function moveCircle() {
    document.addEventListener("mousemove", (e) => {
        let circle = document.querySelector(".circle:last-of-type");
        let box = document.querySelector(".box");
        if (!box || !circle) return;

        const circleRect = circle.getBoundingClientRect();
        const boxRect = box.getBoundingClientRect();

        if (!circle) return;
        if (!inside) {
            circle.style.position = "absolute";
            circle.style.left = e.clientX + "px";
            circle.style.top = e.clientY + "px";
            if (circleRect.left >= boxRect.left && circleRect.right <= boxRect.right && circleRect.top >= boxRect.top && circleRect.bottom <= boxRect.bottom) {
                circle.style.backgroundColor = "var(--purple)";
                inside = true;
            }
        } else {
            if (e.clientX > (boxRect.left + circleRect.width / 2) && e.clientX < (boxRect.right - circleRect.width / 2)) circle.style.left = e.clientX + "px";
            if (e.clientY > (boxRect.top + circleRect.height / 2) && e.clientY < (boxRect.bottom - circleRect.height / 2)) circle.style.top = e.clientY + "px";
        }
    });
}

export function setBox() {
    let box = document.createElement("box");
    box.className = "box";
    document.body.append(box);
}