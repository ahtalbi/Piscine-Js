let inside = false;

export function createCircle() {
    document.addEventListener("mousedown", (e) => {
        inside = false;
        const div = document.createElement("div");
        div.className = "circle";

        div.style.left = `${e.clientX - 25}px`;
        div.style.top = `${e.clientY - 25}px`;

        const circleRect = div.getBoundingClientRect();
        const boxRect = document.querySelector(".box")?.getBoundingClientRect();

        if (boxRect) {
            inside =
                circleRect.left >= boxRect.left &&
                circleRect.right <= boxRect.right &&
                circleRect.top >= boxRect.top &&
                circleRect.bottom <= boxRect.bottom;
            
            if (inside) {
                div.style.backgroundColor = "var(--purple)";
            } else {
                div.style.backgroundColor = "white";
            }
        } else {
            div.style.backgroundColor = "white";
        }
        document.body.append(div);
    });
}

export function moveCircle() {
    document.addEventListener("mousemove", (e) => {
        let circle = document.querySelector(".circle:last-of-type");
        let box = document.querySelector(".box");
        if (!box || !circle) return;

        if (!inside) {
            circle.style.left = `${e.clientX - 25}px`;
            circle.style.top = `${e.clientY - 25}px`;

            const circleRect = circle.getBoundingClientRect();
            const boxRect = box.getBoundingClientRect();

            if (circleRect.left >= boxRect.left &&
                circleRect.right <= boxRect.right &&
                circleRect.top >= boxRect.top &&
                circleRect.bottom <= boxRect.bottom) {
                circle.style.backgroundColor = "var(--purple)";
                inside = true;
            }
        } else {
            const circleRect = circle.getBoundingClientRect();
            const boxRect = box.getBoundingClientRect();

            if (e.clientX < boxRect.left + circleRect.width / 2) circle.style.left = boxRect.left + "px";
            else if (e.clientX > boxRect.right - circleRect.width / 2) circle.style.left = boxRect.right - circleRect.width + "px";
            else circle.style.left = e.clientX - 25 + "px";

            if (e.clientY < boxRect.top + circleRect.height / 2) circle.style.top = boxRect.top + "px";
            else if (e.clientY > boxRect.bottom - circleRect.height / 2) circle.style.top = boxRect.bottom - circleRect.height + "px";
            else circle.style.top = e.clientY - 25 + "px";
        }
    });
}

export function setBox() {
    let box = document.createElement("div");
    box.className = "box";
    document.body.append(box);
}