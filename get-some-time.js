function firstDayWeek(week, year) {
    const weekMs = 7 * 24 * 60 * 60 * 1000;
    let date = new Date(`${year}-01-01`);
    let cw = 1;
    while (cw < week) {
        date = new Date(date.getTime() + weekMs)
        cw++;
    }
    return `${date.getUTCDate()}-${date.getUTCMonth()+1}-${date.getUTCFullYear()}`;
}