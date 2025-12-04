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
    date = (date instanceof Date ? date : new Date(date))
    let i = 1;
    let res = 0;
    let length = date.getUTCFullYear();
    while (i <= length) {
        if (isLeapYear(date)) {
            res++
        };
        date.setUTCFullYear(i);
        console.log(date);
        i++;
    }
    return res;    
}
