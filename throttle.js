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

function opThrottle(func, delay, leading = false, trailing = true) {
  let isTh = false;
  let lArgs;
  return function (...args) {
    if (isTh) return;
    lArgs = args;
    isTh = true;
    if (leading) func(...args);
    setTimeout(() => {
      if (trailing) func(...lArgs);
      isTh = false;
    }, delay);
  }
}
