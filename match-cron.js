function matchCron(cron, date) {
    const [min, hour, day, month, week] = cron.split(' ');
    
    const checks = [
        [min, date.getMinutes()],
        [hour, date.getHours()],
        [day, date.getDate()],
        [month, date.getMonth() + 1],
        [week, date.getDay() === 0 ? 7 : date.getDay()]
    ];
    
    return checks.every(([pattern, value]) => pattern === '*' || Number(pattern) === value);
}
