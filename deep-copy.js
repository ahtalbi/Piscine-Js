function deepCopy(ele, res = (Array.isArray(ele) ? Array.from({length:ele.length}) : {})) {
    for (let k in ele) {
        let t = Object.prototype.toString.call(ele[k]);
        if (t === "[object Array]") {
            deepCopy(ele[k], res[k]);
        } else if (t === "[object Object]") {
            deepCopy(ele[k], res[k]);
        } else {
            res[k] = ele[k];
        }
    }
    return res;
}