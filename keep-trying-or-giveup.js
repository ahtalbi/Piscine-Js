function retry(count, callback) {
    return async function (...args) {
        let c = 0;
        while (true) {
            try {
                return await callback(...args);
            } catch (_) {
                c++;
                if (c > count) {
                    throw new Error("Retry limit reached");
                }
            }
        }
    };
}


function timeout(delay, callback) {
    return async function (...args) {
        return Promise.race([
            callback(...args),
            new Promise((_, reject) =>
                setTimeout(() => reject(new Error('timeout')), delay)
            )
        ]);
    };
}
