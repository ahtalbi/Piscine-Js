function sunnySunday(date) {
    date = (date instanceof Date ? date : new Date(date));
    const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const start = new Date('0001-01-01');
    const dif = Math.floor((date - start) / (1000 * 60 * 60 * 24));
    return weekdays[dif % 6];
}