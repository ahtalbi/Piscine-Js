function format(date, pattern) {
    const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    const weekdays = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
    const y = Math.abs(date.getFullYear());
    const h12 = date.getHours() % 12 || 12;

    return pattern
        .replace(/yyyy/g, String(y).padStart(4,'0'))
        .replace(/y/g, String(y))
        .replace(/GGGG/g, date.getFullYear() >= 1 ? "Anno Domini" : "Before Christ")
        .replace(/G/g, date.getFullYear() >= 1 ? "AD" : "BC")
        .replace(/MMM/g, months[date.getMonth()])
        .replace(/MM/g, String(date.getMonth()+1).padStart(2,'0'))
        .replace(/M/g, date.getMonth()+1)
        .replace(/dd/g, String(date.getDate()).padStart(2,'0'))
        .replace(/d/g, date.getDate())
        .replace(/EEEE/g, weekdays[date.getDay()])
        .replace(/E/g, weekdays[date.getDay()].slice(0,3))
        .replace(/HH/g, String(date.getHours()).padStart(2,'0'))
        .replace(/H/g, date.getHours())
        .replace(/hh/g, String(h12).padStart(2,'0'))
        .replace(/h/g, h12)
        .replace(/mm/g, String(date.getMinutes()).padStart(2,'0'))
        .replace(/m/g, date.getMinutes())
        .replace(/ss/g, String(date.getSeconds()).padStart(2,'0'))
        .replace(/s/g, date.getSeconds())
        .replace(/a/g, date.getHours()<12 ? "AM":"PM")
        .replace(/j/g, "h"); // default hour cycle
}
