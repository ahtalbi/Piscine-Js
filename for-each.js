function forEach(arr, func) {
    for (let [i, v] of arr.entries()) {
        func(v, i, arr)    
    }
}