function debounce(func, delay) {
    let timeLast;
    return function (...args) {
        clearTimeout(timeLast);
        timeLast = setTimeout(() => {
            func(...args);
        }, delay)
    }
}

function ondebounce(func, delay, loading = false) {
    let timeLast, canChange = true;
    return function (...args) {
        if (loading && canChange) {
            func(...args);
            canChange = false;
        }
        clearTimeout(timeLast);
        timeLast = setTimeout(() => {
            canChange = true;
        }, delay)
    }
}