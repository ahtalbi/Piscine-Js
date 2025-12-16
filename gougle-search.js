async function queryServers(serverName, query) {
    const m = `/${serverName}?q=${query}`;
    const b = `/${serverName}_backup?q=${query}`;
    return Promise.race([getJSON(m), getJSON(b)]);
}

function gougleSearch(q) {
    const pr = Promise.all([queryServers('web', q), queryServers('image', q), queryServers('video', q)]).then((results) => {
        return { web: results[0], image: results[1], video: results[2] }
    })

    const errPr = new Promise((_, reject) => {
        setTimeout(() => reject(new Error('timeout')), 80)
    })

    const res = Promise.race([pr, errPr]).then(result => result)
    if (res instanceof Error) {
        throw res;
    }

    return res
}