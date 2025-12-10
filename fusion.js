function fusion(...arr) {
    if (arr.length === 0) return {};
    if (arr.length === 1) return arr[0];
    let res = arr[0];
    for (let i = 1; i < arr.length; i++) {
        let obj = arr[i];
        for (let [k, v] of Object.entries(obj)) {
            if (!(k in res)) { res[k] = obj[k]; continue }
            switch (Object.prototype.toString.call(v).match(/(?<=\s)\w+\]/gi)) {
                case "Array":
                    if (Array.isArray(res[k])) {
                        res[k] = [...res[k], ...v];
                    } else {
                        res[k] = [...v];
                    }
                    break;

                case "String":
                    if (typeof res[k] === "string") {
                        res[k] = res[k] + " " + v;
                    } else {
                        res[k] = v;
                    }
                    break;

                case "Number":
                    if (typeof res[k] === "number") {
                        res[k] = res[k] + v;
                    } else {
                        res[k] = v;
                    }
                    break;

                case "Object":
                    if (res[k] && typeof res[k] === "object" && !Array.isArray(res[k])) {
                        res[k] = fusion(res[k], v);
                    } else {
                        res[k] = structuredClone(v);
                    }
                    break;
            }
        }
    }
}