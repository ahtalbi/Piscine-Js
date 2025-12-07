import { styles } from "./pimp-my-style.data.js"

let i = 0;
let adding = true;
export function pimp() {
    const btn = document.querySelector("button");
    if (adding) {
        btn.classList.add(styles[i]);
        i++;
        if (i >= styles.length) {
            btn.classList.toggle("unpimp");
            adding = false;
        }
    } else {
        i--;
        btn.classList.remove(styles[i])
        if (i < 0) {
            btn.classList.toggle("unpimp");
            i=0;
            adding = true;
        }
    }
}
