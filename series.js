async function series(arr) {
    let res = [];
    for (let v of arr) res.push(await v());
    return res;
}