export function debounce(func, delay) {
    let timeLast;
    return function (...args) {
        clearTimeout(timeLast);
        timeLast = setTimeout(() => {
            func(...args);
        }, delay)
    }
}

export function opDebounce(func, delay, leading = false) {
    let timeLast, canChange = true;
    return function (...args) {
        if (leading && canChange) {
            func(...args);
            canChange = false;
        }
        clearTimeout(timeLast);
        timeLast = setTimeout(() => {
            canChange = true;
        }, delay)
    }
}