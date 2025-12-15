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

function opThrottle(func, delay, {leading = false, trailing = true}) {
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

let count = 0;
function add() { count++; console.log("called", count); }

const throttled = opThrottle(add, 26, { trailing: true });

let calls = 0;
const interval = setInterval(() => {
  calls++;
  throttled();
  if (calls === 4) clearInterval(interval);
}, 16);

// Vérifier le résultat après 100ms
setTimeout(() => {
  console.log("Total calls:", count);
}, 100);