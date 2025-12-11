function deepCopy(ele, res = Array.isArray(ele) ? Array.from({length:ele.length}) : {}) {
    for (let k in ele) {
        let t = Object.prototype.toString.call(ele[k]);
        if (t === "[object Array]") {
            res[k] = Array.from({length:ele[k].length});
            deepCopy(ele[k], res[k]);
        } else if (t === "[object Object]") {
            res[k] = {};
            deepCopy(ele[k], res[k]);
        } else {
            res[k] = ele[k];
        }
    }
    return res;
}

console.log(deepCopy([1, [2, [true]]]));
