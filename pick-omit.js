function pick(obj, str) {
    if (typeof str === "string") str = [str];
    let res = {};
    for (let k of Object.keys(obj)) {
         if (str.includes(k)) {
            res[k] = obj[k];
        }
    }
    return res;
}

function omit(obj, str) {
    if (typeof str === "string") str = [str];
    let res = {};
    for (let k of Object.keys(obj)) {
        if (!str.includes(k)) {
            res[k] = obj[k];
        }
    }
    return res;
}

console.log(omit({ drill: 'bosh', grinders: 'DeWalt', saws: ' Makita' }, ['grinders', 'saws']));