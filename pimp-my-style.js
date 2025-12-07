import { styles } from "./pimp-my-style.data.js"

let i = 0, going = true;
export function pimp() {
    console.log(i+1);

    if (going) {
        document.querySelector("button").classList.add(styles[i]);
        if (i + 1 <= styles.length) i++;
        else {
            going = false;
            document.querySelector("button").classList.toggle("unpimp");
        };
    } else {
        document.querySelector("button").classList.remove(styles[i]);
        if (i - 1 >= 0) i--;
        else {
            going = true;
            document.querySelector("button").classList.toggle("unpimp");
        };
    }
}