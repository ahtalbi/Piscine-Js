let inside = false;

export function createCircle() {
    document.addEventListener("mousedown", (e) => {
        const div = document.createElement("div");
        div.className = "circle";
        div.style.position = "absolute";

        document.body.append(div);
        
        const rect = div.getBoundingClientRect();

        div.style.left = e.clientX - (rect.width / 2) + "px";
        div.style.top = e.clientY - (rect.height / 2) + "px";

        const circleRect = div.getBoundingClientRect();
        const boxRect = document.querySelector(".box").getBoundingClientRect();
        inside =
            circleRect.left >= boxRect.left &&
            circleRect.right <= boxRect.right &&
            circleRect.top >= boxRect.top &&
            circleRect.bottom <= boxRect.bottom;

        div.style.backgroundColor = inside ? "var(--purple)" : "white";
    });
}

export function moveCircle() {
    document.addEventListener("mousemove", (e) => {
        let circle = document.querySelector(".circle:last-of-type");
        let box = document.querySelector(".box");
        if (!box || !circle) return;

        const circleRect = circle.getBoundingClientRect();
        const boxRect = box.getBoundingClientRect();

        if (!inside) {
            circle.style.position = "absolute";
            circle.style.left = e.clientX + "px";
            circle.style.top = e.clientY + "px";
            if (circleRect.left >= boxRect.left && circleRect.right <= boxRect.right && circleRect.top >= boxRect.top && circleRect.bottom <= boxRect.bottom) {
                circle.style.backgroundColor = "var(--purple)";
                inside = true;
            }
        } else {
            if (e.clientX < boxRect.left + circleRect.width / 2) circle.style.left = boxRect.left + circleRect.width / 2 + "px";
            else if (e.clientX > boxRect.right - circleRect.width / 2) circle.style.left = boxRect.right - circleRect.width / 2 + "px";
            else circle.style.left = e.clientX + "px";

            if (e.clientY < boxRect.top + circleRect.height / 2) circle.style.top = boxRect.top + circleRect.height / 2 + "px";
            else if (e.clientY > boxRect.bottom - circleRect.height / 2) circle.style.top = boxRect.bottom - circleRect.height / 2 + "px";
            else circle.style.top = e.clientY + "px";
        }
    });
}

export function setBox() {
    let box = document.createElement("box");
    box.className = "box";
    document.body.append(box);
}