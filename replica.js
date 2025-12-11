function replica(...objs) {
    let res = {};
    for (let obj of objs) {
        function rec(obj, res) {
            for (let k in obj) {
                if (Object.prototype.toString.call(obj[k]) === "[object Object]") {
                    if (Object.prototype.toString.call(res[k]) === "[object Object]") {
                        res[k] = { ...res[k],...obj[k] };
                    } else {
                        res[k] = obj[k];
                    }
                    rec(obj[k], res[k]);
                } else {
                    res[k] = obj[k];
                }
            }
        }
        rec(obj, res);
    }
    return res;
}

// console.log(replica({ a: 1 }, { b: 2 })); 
// // { a: 1, b: 2 }

// console.log(replica({ user: { name: "Alice" } }, { user: { age: 25 } })); 
// // { user: { name: "Alice", age: 25 } }

// console.log(replica({ settings: { theme: "dark" } }, { settings: { layout: "grid" } }, { settings: { showSidebar: true } })); 
// // { settings: { theme: "dark", layout: "grid", showSidebar: true } }

// console.log(replica({ a: { b: 1 } }, { a: { c: 2 } }, { d: 3 })); 
// // { a: { b: 1, c: 2 }, d: 3 }

// console.log(replica({ x: 1 }, { y: 2 }, { z: 3 })); 
// // { x: 1, y: 2, z: 3 }

// console.log(replica({ a: 2 }, { a: [4] }).a, [4]);

// console.log(replica({ a: [1, 2, 4] }, { a: { b: [4] } }).a);

console.log(replica({ a: { b: 1, c: 2 } }, { a: { c: 23 } }), { a: { b: 1, c: 23 } });


// const a = { x: 1, y: { z: 2 } }
// const b = { y: { w: 3 }, k: [1, 2] }
// const c = { func: console.log, reg: /hello/ }

// const merged = replica({}, a, b, c)

// console.log(merged)