function flow(arr) {
    return function (...args) {
        let res = arr[0](...args);
        for (let i = 1; i < arr.length; i++) {
            res = arr[i](res);
        }
        return res;
    }
}