const square = (nbr) => nbr * nbr
const add2Numbers = (nbr1, nbr2) => nbr1 + nbr2


function flow(arr) {
    return function (...args) {
        let res = arr[0](...args);
        for (let i = 1; i < arr.length; i++) {
            result = arr[i](result);
        }
        return res;
    }
}

const flowedFunctions = flow([add2Numbers, square])
console.log(flowedFunctions(2, 3)); // -> 25