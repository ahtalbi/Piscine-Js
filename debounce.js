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
        clearTimeout(lt);
        if (leading) func(...args);
        lt = setTimeout(() => {
            if (!leading) func(...args)
        }, delay);
    }
}