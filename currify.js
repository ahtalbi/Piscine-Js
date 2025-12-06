function currify(func) {
    let args = [], n = func.length;
    console.log(n, func);
    
    return function f(arg) {
        
        args.push(arg);
        console.log(arg, args, n);
        return args.length === n ? func(...args) : f;
    }
}
