export function createCircle() {
    document.addEventListener("mousedown", (e) => {
        const div = document.createElement("div");
        div.className = "circle";
        div.style.backgroundColor = "white";
        div.style.position = "absolute";
        div.style.transform = "translate(-50%, -50%)";
        div.style.left = e.clientX + "px";
        div.style.top = e.clientY + "px";
        document.body.append(div);
    });
}

export function moveCircle() {
    document.addEventListener("mousemove", (e) => {
        let circle = document.querySelector(".circle:last-of-type");
        if (!circle) return;

        circle.style.position = "absolute";
        circle.style.left = e.clientX + "px";
        circle.style.top = e.clientY + "px";

        let box = document.querySelector(".box");
        if (!box) return;

        const circleRect = circle.getBoundingClientRect();
        const boxRect = box.getBoundingClientRect();

        if (circleRect.left >= boxRect.left && circleRect.right <= boxRect.right && circleRect.top >= boxRect.top && circleRect.bottom <= boxRect.bottom) {
            
        }
    });
}

export function setBox() {
    let box = document.createElement("box");
    box.className = "box";
    document.body.append(box);
}