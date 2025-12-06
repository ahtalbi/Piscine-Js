function reduce(arr, fn) {
    const n = arr.length;
    if (n < 1) throw "error";
    let res;
    for (let i = 0; i < n; i++) res += fn(arr[i-1], arr[i]);
    return res;
}

function reduceRight(arr, fn) {
    const n = arr.length;
    if (n < 1) throw "error";
    let res;
    for (let i = n - 2; i >= 0; i--) res += fn(arr[i], arr[i+1]);
    return res;
}

function fold(arr, fn, start) {
    const n = arr.length;
    if (n < 1) throw "error";
    let res = start;
    for (let i = 0; i < n; i++) res += fn(arr[i-1], arr[i]);
    return res;
}

function foldRight(arr, fn, start) {
    const n = arr.length;
    if (n < 1) throw "error";
    let res = start;
    for (let i = n - 2; i >= 0; i--) res += fn(arr[i], arr[i+1]);
    return res;
}

console.log( fold([3, 10, 26, 0], x => x, 0) ,  [3, 10, 26, 0].reduce(x => x,0));
