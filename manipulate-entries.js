// small database with nutrition facts, per 100 grams
// prettier-ignore
const nutritionDB = {
  tomato:  { calories: 18,  protein: 0.9,   carbs: 3.9,   sugar: 2.6, fiber: 1.2, fat: 0.2   },
  vinegar: { calories: 20,  protein: 0.04,  carbs: 0.6,   sugar: 0.4, fiber: 0,   fat: 0     },
  oil:     { calories: 48,  protein: 0,     carbs: 0,     sugar: 123, fiber: 0,   fat: 151   },
  onion:   { calories: 0,   protein: 1,     carbs: 9,     sugar: 0,   fiber: 0,   fat: 0     },
  garlic:  { calories: 149, protein: 6.4,   carbs: 33,    sugar: 1,   fiber: 2.1, fat: 0.5   },
  paprika: { calories: 282, protein: 14.14, carbs: 53.99, sugar: 1,   fiber: 0,   fat: 12.89 },
  sugar:   { calories: 387, protein: 0,     carbs: 100,   sugar: 100, fiber: 0,   fat: 0     },
  orange:  { calories: 49,  protein: 0.9,   carbs: 13,    sugar: 9,   fiber: 0.2, fat: 0.1   },
}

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
        for (let key in nutritionDB[k]) res[key] = Number(num.toFixed((nutritionDB[k][key] / 100) * v));    
        return [k, res];
    }, s = {});
}

console.log(totalCalories( { oil: 500, onion: 230, garlic: 220, paprika: 480 }));
