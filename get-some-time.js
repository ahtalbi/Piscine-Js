function firstDayWeek(week, year) {
    const weekMs = 7 * 24 * 60 * 60 * 1000;
    let date = new Date(`${year}-01-01`);
    let cw = 1;
    while (cw < week) {
        date = new Date(date.getTime() + weekMs)
        cw++;
    }
    let cd = date.getUTCDay();
    while (cd !== 1) {
        if (cd === 0) {
            date.setUTCDate(date.getUTCDate() + 1);
            cd = date.getUTCDay();
            continue;
        }
        date.setUTCDate(date.getUTCDate() - 1);
        cd = date.getUTCDay();
    }
    const d = String(date.getUTCDate()).padStart(2, '0');
    const m = String(date.getUTCMonth() + 1).padStart(2, '0');
    const y = date.getUTCFullYear();
    return `${d}-${m}-${y}`;
}


console.log(firstDayWeek(52, '1000'));
