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
  let lt = null;
  let lArgs = null;
  let tried = false;

  return function (...args) {
    lArgs = args;

    if (!lt) {
      if (leading) {
        func(...lArgs);
        lArgs = null;
      } else {
        tried = true;
      }

      lt = setTimeout(() => {
        if (trailing && (tried || lArgs)) {
          func(...lArgs || []);
        }
        lt = null;
        lArgs = null;
        tried = false;
      }, delay);
    } else {
      tried = true;
    }
  };
}
