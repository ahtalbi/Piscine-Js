function findIP(str) {
    str = [...str.matchAll(/((?:\d{1,3}\.){3}\d{1,3})(?::(\d+))?/g)]
        .map(v => v[2] ? [v[0], v[1], v[2]] : [v[0], v[1]])
        .filter(v => {
            let [_, ip, port] = v;
            if (!ip.split(".").every(x => /^0$|^[1-9]\d{0,2}$/.test(x) && +x <= 255)) return false;
            if (port && (+port < 0 || +port > 65535)) return false;
            return true;
        });
    return str.map(x => x[0]);
}