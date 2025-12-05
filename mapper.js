function map(arr, fn) {
    const result = [];
    for (let i = 0; i < arr.length; i++) {
        result.push(fn(arr[i]));
    }
    return result;
}

function flatMap(arr, fn) {
    const result = [];
    for (let i = 0; i < arr.length; i++) {
        result.push(...fn(arr[i]));
    }
    return result;
}
