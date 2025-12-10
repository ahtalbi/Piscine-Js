function pick(obj, str) {
    if (typeof str === "string") str = [str];
    let res = {};
    for (let v of str) {
        for (let k of Object.keys(obj)) {
            if (v === k) {
                res[k] = obj[k];
            }
        }
    }
    return res;
}

function omit(obj, str) {
    if (typeof str === "string") str = [str];
    let res = {};
    for (let v of str) {
        for (let k of Object.keys(obj)) {
            if (v !== k) {
                res[k] = obj[k];
            }
        }
    }
    return res;
}