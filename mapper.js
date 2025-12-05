function map(arr, fn) {
    const result = [];
    for (let i = 0; i < arr.length; i++) {
        result.push(fn(arr[i], i , arr));
    }
    return result;
}

function flatMap(arr, fn) {
    const result = [];
    for (let i = 0; i < arr.length; i++) {
        const mapped = fn(arr[i], i , arr);
        if (Array.isArray(mapped)) result.push(...mapped);
        else result.push(mapped);
    }
    return result;
}
