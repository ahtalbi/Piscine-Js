const isValid = (date) => {
    if (date instanceof Date) {
        return !isNaN(date.getTime());
    }
    if (typeof date === "number") {
        return !isNaN(date) && !isNaN(new Date(date).getTime());
    }
    return false;
};

const isFriday = (date) => isValid(date) && ((date instanceof Date ? date : new Date(date)).getUTCDay() === 5);
const isWeekend = (date) => isValid(date) && (((date instanceof Date ? date : new Date(date)).getUTCDay() === 6) || ((date instanceof Date ? date : new Date(date)).getUTCDay() === 0));
const isLeapYear = (date) => {
    let cy, ay;
    if (isValid(date)) {
        cy = (date instanceof Date ? date : new Date(date)).getUTCFullYear();
        cy = new Date(`${cy}-01-01`);
        ay = cy.getUTCFullYear()+1;
        ay = new Date(`${ay}-01-01`);
        return ((ay-cy) / 1000 / 60 / 60 / 24) === 366 ? true : false;
    }
    return false;
};
const isLastDayOfMonth = (d) => {
    if (!isValid(d)) return false;
    d = d instanceof Date ? d : new Date(d);
    const m = d.getUTCMonth();
    const n = new Date(d);
    n.setUTCDate(n.getUTCDate() + 1);
    return m !== n.getUTCMonth();
};
