function replica(...objs) {
    let res = {};
    for (let obj of objs) {
        function rec(obj) {
            for (let k in obj) {
                if (Object.prototype.toString.call(obj[k]) === "[object Object]") {
                    if (res[k]) {
                        res[k] = { ...res[k], ...obj[k] };
                    } else {
                        res[k] = { ...obj[k] }
                    }
                    rec(obj[k])
                } else if (Object.prototype.toString.call(obj[k]) === "[object Array]") {
                    continue;
                } else {
                    res[k] = obj[k];
                }
            }
        }
        rec(obj);
    }
    return res;
}

console.log(replica({ a: 1 }, { b: 2 })); 
// { a: 1, b: 2 }

console.log(replica({ user: { name: "Alice" } }, { user: { age: 25 } })); 
// { user: { name: "Alice", age: 25 } }

console.log(replica({ settings: { theme: "dark" } }, { settings: { layout: "grid" } }, { settings: { showSidebar: true } })); 
// { settings: { theme: "dark", layout: "grid", showSidebar: true } }

console.log(replica({ a: { b: 1 } }, { a: { c: 2 } }, { d: 3 })); 
// { a: { b: 1, c: 2 }, d: 3 }

console.log(replica({ x: 1 }, { y: 2 }, { z: 3 })); 
// { x: 1, y: 2, z: 3 }

console.log(replica({ a: [1, 2, 4] }, { a: { b: [4] } }).a);
