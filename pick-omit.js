function pick(obj, str) {
    if (typeof str === "string") str = [str];
    let res = {};
    for (let v of str) {
        for (let k in obj) {
            if (v.includes(k) || k.includes(v)) {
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
        for (let k in obj) {
            if (!(v.includes(k) || k.includes(v))) {
                res[k] = obj[k];
            }
        }
    }
    return res;
}