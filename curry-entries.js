const defaultCurry = (a) => (b) => ({ ...a, ...b });

const mapCurry = (func) => (obj) => {
    let res = {};
    for (let key in obj) {
        const [k, v] = func([key, obj[key]]);
        res[k] = v;
    }
    return res;
};

const reduceCurry = (func) => (obj) => (s = 0) => {
    let res = s;
    for (let k in obj) res = func(res, [k, obj[k]]);
    return res;
};

const filterCurry = (func) => (obj) => {
    let res = {};
    for (let k in obj) {
        if (func([k, obj[k]])) res[k] += obj[k];
    }
    return res;
};

const reduceScore = (obj, start = 0) => {
    obj = filterCurry(([_, v]) => v.isForceUser)(obj);
    return reduceCurry((a, [_, v]) =>
        a + (v.pilotingScore + v.shootingScore)
    )(obj)(start);
};

const filterForce = (obj) => {
    return filterCurry(([_, v]) => v.isForceUser && v.shootingScore >= 80)(obj);
};

const mapAverage = (obj) => {
    return mapCurry(([k, v]) => [k, { ...v, averageScore: (v.pilotingScore + v.shootingScore) / 2 }])(obj);
};