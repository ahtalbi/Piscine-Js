function sunnySunday(date) {
    date = (date instanceof Date ? date : new Date(date));
    const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const start = new Date('0001-01-01T00:00:00Z');
    const dif = Math.floor((date - start) / 86400000);
    return weekdays[dif % 6];
}