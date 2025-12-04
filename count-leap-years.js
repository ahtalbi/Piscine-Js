const isValid = (date) => {
    if (date instanceof Date) {
        return !isNaN(date.getTime());
    }
    if (typeof date === "number") {
        return !isNaN(date) && !isNaN(new Date(date).getTime());
    }
    return false;
};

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


function countLeapYears(date) {
    date = (date instanceof Date ? date : new Date(date));
    let year = date.getUTCFullYear();
    let tmp = new Date(date); 
    let res = 0;

    for (let i = 1; i <= year; i++) {
        tmp.setUTCFullYear(i);
        if (isLeapYear(tmp)) res++;
    }
    return res;
}