export function throttle(func, delay) {
    let lt = Date.now() - delay;
    let timeLast;
    let lastArgs;
    return function (...args) {
        lastArgs = args;
        clearTimeout(timeLast)
        if (lt < Date.now() - delay) {
            func(...args)
            lt = Date.now();
        } else {
            timeLast = setTimeout(() => {
                lt = Date.now();
                func(...lastArgs);
                clearTimeout(timeLast)
            }, delay - (Date.now() - lt));
        }
    }
}

export function opThrottle(func, delay) {
}