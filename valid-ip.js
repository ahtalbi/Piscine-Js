function findIP(str) {
    str = [...str.matchAll(/((?:\d{1,3}\.){3}\d{1,3})(?:\:(\d+))?/g)].map(v => v[2] ? [v[0], v[1], v[2]] : [v[0], v[1]]);
    str.filter(v => {
        
    })
}
