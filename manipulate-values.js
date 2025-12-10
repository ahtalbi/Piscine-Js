function filterValues(obj, fn) {
    let res = {};
    for (let key in obj) {
        let v = obj[key];
        if (fn(v)) res[key] = v;
    }
    return res;
}

function mapValues(obj, fn) {
    let res = {};
    for (let key in obj) res[k] = fn(obj[key]);
    return res;
}

function reduceValues(obj, fn, s) {
    let res = s;
    for (let key in obj) {
        if (obj.hasOwnProperty(key)) res[key] = fn(obj[key], key);
    }
    return res;
}


onsole.log(filterValues(nutrients, (nutrient) => nutrient <= 12))
// output: { carbohydrates: 12, fat: 5 }

console.log(mapValues(nutrients, (v) => v + 1))
// output: { carbohydrates: 13, protein: 21, fat: 6 }

console.log(reduceValues(nutrients, (acc, cr) => acc + cr))
// output: 37