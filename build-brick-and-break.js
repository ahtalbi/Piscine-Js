export function build(n) {
    let i = 1;
    let s = setInterval(() => {
        let div = document.createElement('div');
        div.id = `brick-${i}`;
        if (i % 3 === 2) div.dataset.foundation = true;
        document.body.appendChild(div);
        if (i === n) clearInterval(s);
        i++;
    }, 100)
}

export const repair = (...ids) => {
    ids.forEach(id => {
        const brick = document.getElementById(id);


        if (brick.dataset.foundation === "true") {
            brick.dataset.repaired = "in progress";
        } else {
            brick.dataset.repaired = "true";
        }
    });
};

export function destroy() {
    let bricks = document.querySelectorAll('[id^="brick-"]');
    if (bricks.length > 0) bricks[bricks.length - 1].remove();
}
