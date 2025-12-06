function flow(arr) {
    return function (...args) {
        let res;
        for (let v of arr) {
            res = v(res, ...args);
        }
        return res;
    }
}