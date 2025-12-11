function replica(obj) {
    let res = {};
    function rec(obj) {
        for (let k in obj) {
            if (Object.prototype.toString.call(obj[k]) === "[object Object]") {
                rec(obj[k])
            } else {
                res[k] = {...obj[k]};
            }
        }
    }
    rec(obj);
    return res;
}