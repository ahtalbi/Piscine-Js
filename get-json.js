async function getJSON(path, params) {
    params = new URLSearchParams(params).toString();
    path = path + "?" + params;
    const res = await fetch(path); 0
    if (!res.ok) {
        throw new Error(res.statusText);
    }
    const d = await res.json();
    const { error, data } = d;
    if (error) throw new Error(error);

    return data;
}