function sunnySunday(date) {
    const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    return weekdays[(date.getTime() / 1000 / 60 / 60 / 24) % 6];
}