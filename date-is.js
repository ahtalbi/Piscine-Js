const isValid = (date) => {
    if (date instanceof Date) {
        return !isNaN(date.getTime());
    }
    if (typeof date === "number") {
        return !isNaN(date) && !isNaN(new Date(date).getTime());
    }
    return false;
};
const isAfter = (date1, date2) => date1.getTime() > date2.getTime();
const isBefore = (date1, date2) => date1.getTime() < date2.getTime();
const isFuture = (date1, date2) => date1.getTime() > date2.getTime();
const isPast = (date1, date2) => date1.getTime() < date2.getUTCTime();
console.log(isValid('2013-01-01'));
console.log(isValid(''));