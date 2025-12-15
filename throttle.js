function throttle(func, delay) {
  let isTh = false;
  return function (...args) {
    if (isTh) return;
    isTh = true;
    setTimeout(() => {
      func(...args);
      isTh = false;
    }, delay);
  }
}

function opThrottle(func, delay, leading = false, trailing = true) {
  let isTh = false;
  return function (...args) {
    if (isTh) return;
    isTh = true;
    if (leading && !trailing) func(...args);
    setTimeout(() => {
      if (leading && !trailing) func(...args);
      isTh = false;
    }, delay);
  }
}
