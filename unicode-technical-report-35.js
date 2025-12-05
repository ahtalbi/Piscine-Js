function format(d, p) {
    const R = {
        yyyy: () => String(Math.abs(d.getFullYear())).padStart(4, '0'),
        y: () => String(Math.abs(d.getFullYear())),
        MMMM: () => ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"][d.getMonth()],
        MMM: () => ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][d.getMonth()],
        MM: () => String(d.getMonth() + 1).padStart(2, '0'),
        M: () => String(d.getMonth() + 1),
        dd: () => String(d.getDate()).padStart(2, '0'),
        d: () => String(d.getDate()),
        EEEE: () => ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][d.getDay()],
        E: () => ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][d.getDay()],
        HH: () => String(d.getHours()).padStart(2, '0'),
        H: () => String(d.getHours()),
        hh: () => String(d.getHours() % 12 || 12).padStart(2, '0'),
        h: () => String(d.getHours() % 12 || 12),
        mm: () => String(d.getMinutes()).padStart(2, '0'),
        m: () => String(d.getMinutes()),
        ss: () => String(d.getSeconds()).padStart(2, '0'),
        s: () => String(d.getSeconds()),
        a: () => d.getHours() < 12 ? 'AM' : 'PM',
        GGGG: () => d.getFullYear() < 0 ? 'Before Christ' : 'Anno Domini',
        G: () => d.getFullYear() < 0 ? 'BC' : 'AD'
    };
    return p.replace(/yyyy|y|MMMM|MMM|MM|M|dd|d|EEEE|E|HH|H|hh|h|mm|m|ss|s|a|GGGG|G/g, k => R[k] ? R[k]() : k);
}