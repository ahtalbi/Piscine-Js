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
    if (!arr.length) {
        return Promise.resolve([]);
    }
    if (count === 0) {
        return Promise.resolve(undefined);
    }

    return new Promise((resolve, reject) => {
        let res = [];
        let fail = 0;

        arr.forEach(item => {
            Promise.resolve(item)
                .then(val => {
                    if (res.length < count) {
                        res.push(val);
                        if (res.length === count) resolve(res);
                    }
                })
                .catch(() => {
                    fail++;
                    if (fail > arr.length - count) reject(new Error('Too many promises rejected'));
                });
        });
    });
}