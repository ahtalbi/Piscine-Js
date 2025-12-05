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
        if (Array.isArray(fn(arr[i]))) result.push(...fn(arr[i]))
        else result.push(fn(arr[i]))
    }
    return result;
}
