function retry(count, callback) {
    let c = 0;
    return async function (...args) {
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
    }
}

function timeout(delay, callback) {
    return async function (...args) {
        Promise.race([
            await callback(...args),
            new Promise((_, reject) =>
                setTimeout(() => reject(new Error('timeout')), delay)
            )
        ]);
    }
}