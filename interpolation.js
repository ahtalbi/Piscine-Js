function interpolation({ step, start, end, callback, duration } = {}) {
    let t = 0;
    let d = start;
    let inter = setInterval(() => {
        if (t === step) { clearInterval(inter); return };
        callback([d, t * (duration / step)]);
        t++;
        d += (end - start) / step;
    }, duration / step);
}