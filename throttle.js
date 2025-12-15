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

function opThrottle(func, delay, { leading = false, trailing = false } = {}) {
  let lt;
  let lArgs;
  let tryed = false;
  return function (...args) {
    lArgs = args;
    if (lt) {tryed = true; return};
    if (leading) func(...args);
    lt = setTimeout(() => {
      if (trailing && tryed) func(...lArgs);
      lt = null;
      tryed = false;
    }, delay);
  }
}

