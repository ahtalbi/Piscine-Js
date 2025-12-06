function reduce(arr, fn) {
    const n = arr.length;
    if (n < 1) throw "error";
    let res;
    for (let i = 1; i < n; i++) res += fn(arr[i], arr[i + 1]);
    if (isNaN(res)) throw "error";
    return res;
}

function reduceRight(arr, fn) {
    const n = arr.length;
    if (n < 1) throw "error";
    let res;
    for (let i = n - 2; i >= 0; i--) res += fn(arr[i], arr[i + 1]);
    if (isNaN(res)) throw "error";
    return res;
}

function fold(arr, fn, start) {
    const n = arr.length;
    if (n < 1) throw "error";
    let res = start;
    for (let i = 1; i < n; i++) res += fn(arr[i - 1], arr[i]);
    if (isNaN(res)) throw "error";
    return res;
}

function foldRight(arr, fn, start) {
    const n = arr.length;
    if (n < 1) throw "error";
    let res = start;
    for (let i = n - 2; i >= 0; i--) res += fn(arr[i], arr[i + 1]);
    if (isNaN(res)) throw "error";
    return res;
}
