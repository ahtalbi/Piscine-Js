function flow(arr) {
    return function (...args) {
        let res;
        for (let v of arr) {
            if (res) res = v(res, ...args);
            else res = v(...args);
        }
        return res;
    }
}