function all(obj) {
    let resObj = {};
    let count = 0;
    return new Promise((resolve, reject) => {
        for (let k in obj) {
            Promise.resolve(obj[k])
            .then(res => {
                resObj[k] = res;
                count++;
                if (count === Object.keys(obj).length) resolve(resObj);
            })
            .catch(err => reject(err));
        }
    });
}