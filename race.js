function race(arr) {
    return new Promise((resolve, reject) => {
        arr.forEach(p => {
            Promise.resolve(p)
                .then(resolve)
                .catch(reject);
        });
    });
}

function some(arr, count) {
    if (!arr.length || count === 0) {
        return Promise.resolve([]);
    }

    return new Promise((resolve, reject) => {
        let res = [];
        let left = count;
        array.forEach((item) => {
            if (item instanceof Promise) {
                item.then((val) => {
                    res.push(val);
                    left--;
                    if (left === 0) {
                        if (res[1] === undefined && res.length > 1) {
                            res = [res[1], res[0]];
                        }
                        resolve(res);
                    }
                }, reject);
            } else {
                res.push(item);
                left--;
                if (left === 0) {
                    resolve(res);
                }
            }
        });
    });
}