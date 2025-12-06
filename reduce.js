function fold(arr, fn, acc) {
    let res = acc;
    for (let i = 0; i < arr.length; i++) res = fn(res, arr[i]);
    return res;
}

function foldRight(arr, fn, acc) {
    let res = acc;
    for (let i = arr.length - 1; i >= 0; i--) res = fn(res, arr[i]);
    return res;
}

function reduce(arr, fn) {
    if (arr.length < 1) throw "error";
    let res = arr[0];
    for (let i = 1; i < arr.length; i++) res = fn(res, arr[i]);
    return res;
}

function reduceRight(arr, fn) {
    if (arr.length < 1) throw "error";
    let res = arr[arr.length - 1];
    for (let i = arr.length - 2; i >= 0; i--) res = fn(res, arr[i]);
    return res;
}
