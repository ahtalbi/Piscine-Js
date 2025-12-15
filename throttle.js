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
  return function (...args) {
    lArgs = args;
    if (lt) return;
    if (leading) func(...args);
    lt = setTimeout(() => {
      if (trailing) func(...lArgs);
      lt = null;
    }, delay);
  }
}

