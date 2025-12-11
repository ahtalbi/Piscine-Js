function filterEntries(obj, fn) {
    let res = {};
    for (let key in obj) {
        if (fn([key, obj[key]])) res[key] = obj[key];
    }
    return res;
}

function mapEntries(obj, fn) {
    let res = {};
    for (let key in obj) {
        const [nK, nV] = fn([key, obj[key]]);
        res[nK] = nV;
    }
    return res;
}

function reduceEntries(obj, fn, s = 0) {
    let res = s;
    for (let key in obj) res = fn(res, [key, obj[key]]);
    return res;
}

function totalCalories(obj) {
    let nDB = filterEntries(nutritionDB, ([k, _]) => k in obj);
    let res = 0;
    for (let [k, _] of Object.entries(nDB)) res += nDB[k].calories / 100 * obj[k];
    return Number(res.toFixed(1));
}

function lowCarbs(obj) {
    return filterEntries(obj, ([k, v]) => {
        return ((nutritionDB[k].carbs / 100) * v) < 50;
    });
}

function cartTotal(obj) {
    return mapEntries(obj, ([k, v]) => {
        let res = {};
        for (let key in nutritionDB[k]) {
            res[key] = Number(((nutritionDB[k][key] / 100) * v).toFixed(3));
        }
        return [k, res];
    });
}