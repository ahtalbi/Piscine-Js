function format(date, pattern) {
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    return pattern.replace(/yyyy/g, String(Math.abs(date.getFullYear())).padStart(4, '0'))
        .replace(/y/g, String(Math.abs(date.getFullYear())))
        .replace(/MMM/g, months[date.getMonth()])
        .replace(/MM/g, String(date.getMonth() + 1).padStart(2, '0'))
        .replace(/M/g, date.getMonth() + 1)
        .replace(/dd/g, String(date.getDate()).padStart(2, '0'))
        .replace(/d/g, date.getDate())
        .replace(/EEEE/g, weekdays[date.getDay()])
        .replace(/E/g, weekdays[date.getDay()].slice(0, 3))
        .replace(/HH/g, String(date.getHours()).padStart(2, '0'))
        .replace(/H/g, date.getHours())
        .replace(/hh/g, String(date.getHours() % 12 || 12).padStart(2, '0'))
        .replace(/h/g, date.getHours() % 12 || 12)
        .replace(/mm/g, String(date.getMinutes()).padStart(2, '0'))
        .replace(/m/g, date.getMinutes())
        .replace(/ss/g, String(date.getSeconds()).padStart(2, '0'))
        .replace(/s/g, date.getSeconds())
        .replace(/a/g, date.getHours() < 12 ? 'AM' : 'PM');
}

