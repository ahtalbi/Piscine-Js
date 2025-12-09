function invert(obj) {
    let res = {};
    for (let [key, val] of obj.enteries()) res[val] = key;
    return res;
}