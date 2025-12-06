function every(arr, fn) {
    for (let v of arr) {
        if (!fn(v)) {
            return false;
        }
    }
    return true;
}

function some(arr, fn) {
    for (let v of arr) {
        if (fn(v)) {
            return true;
        }
    }
    return false;
}

function none(arr, fn) {
    for (let v of arr) {
        if (fn(v)) {
            return false;
        }
    }
    return true;
}