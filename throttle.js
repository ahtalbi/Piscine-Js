export function throttle(func, delay) {
    let lt = Date.now() - delay;
    return function(...args) {
        if (lt < Date.now() - delay) {
            func(...args)
            lt = Date.now();
        }
    }
}

export function opThrottle(func, delay) {
}