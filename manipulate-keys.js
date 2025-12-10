function filterKeys(obj, fn) {
    let res = {};
    for (let [key, val] of Object.entries(obj)) {
        if (fn(key)) res[key] = val;
    }
    return res;
}

function mapKeys(obj, fn) {
    let res = {};
    for (let [key, val] of Object.entries(obj)) res[fn(key)] = val;
    return res;
}

function reduceKeys(obj, fn) {
    let res, i = 0;
    for (let key in obj) {
        if (i < 1) {
            res = key;
            i++;
            continue;
        }
        res = fn(res, key)
    };
    return res;
}

const nutrients = { carbohydrates: 12, protein: 20, fat: 5 }

console.log(filterKeys(nutrients, (key) => /protein/.test(key)))
// output: { protein: 20 }

console.log(mapKeys(nutrients, (k) => `-${k}`))
// output: { -carbohydrates: 12, -protein: 20, -fat: 5 }

console.log(reduceKeys(nutrients, (acc, cr) =>acc.concat(', ', cr)))
// output: carbohydrates, protein, fat