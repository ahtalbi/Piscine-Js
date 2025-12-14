function debounce(func, delay) {
    let timeLast;
    return function(...args) {
        clearTimeout(timeLast);
        setTimeout(() => {
            func(...args);
        }, delay)
    }
}