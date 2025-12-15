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
  let tried = false; 

  return function (...args) {
    lArgs = args;
    if (lt) {
      tried = true;
      return;
    }
    if (leading) {
      func(...args);
    }
    lt = setTimeout(() => {
      if (trailing && tried) {
        func(...lArgs);
      }
      lt = null;
      tried = false;
    }, delay);
  }
}
