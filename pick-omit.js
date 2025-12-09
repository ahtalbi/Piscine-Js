function pick(obj, str) {
    if (typeof str === "string") str = [str];
    const res = {};
    for (const key of str) {
        if (key in obj) {
            res[key] = obj[key];
        }
    }
    return res;
}

function omit(obj, str) {
    if (typeof str === "string") str = [str];
    const res = {};
    for (const key of obj) {
        if (!str.includes(key)) {
            res[key] = obj[key];
        }
    }
    return res;
}