export function debounce(func, delay) {
    let lt;
    return function(...args) {
        clearTimeout(lt);
        lt = setTimeout(() => {
            func(...args);
        }, delay);
    }
}

export function opDebounce(func, delay, leading = false) {
    let lt;
    return function(...args) {
        if (leading && !lt) func(...args);
        clearTimeout(lt);
        lt = setTimeout(() => {
            if (!leading) func(...args);
            lt = null;
        }, delay);
    }
}