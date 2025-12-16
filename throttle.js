function throttle(func, delay) {
  let isTh = false;
  return function (...args) {
    if (isTh) return;
    func(...args);
    isTh = true;
    setTimeout(() => {
      isTh = false;
    }, delay);
  }
}

const opThrottle = (func, delay, { leading = false, trailing = false } = {}) => {
    let lt = null;
    let lArgs = null;
    return (...args) => {
        lArgs = args
        if (!lt) {
            if (leading) {
                func(...args)
            }
            lt = setTimeout(() => {
                if (trailing && !leading) {
                    func(...lArgs)
                }
                lt = null
                lArgs = null
            }, delay)
        }
    }
}
