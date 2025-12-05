const adder = (arr, init = 0) =>
  arr.reduce((a, v) => a + v, init)

const sumOrMul = (arr, init = 0) =>
  arr.reduce((a, v) => (v % 2 === 0 ? a * v : a + v), init)

const funcExec = (arr, init = undefined) =>
  arr.reduce((acc, fn) => fn(acc), init)
