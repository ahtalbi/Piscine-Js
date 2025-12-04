function sunnySunday(date) {
    date = (date instanceof Date ? date : new Date(date));
    const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    return weekdays[Math.abs(Math.floor(date.getTime() / 86400000) % 6)];
}