const isValid =(date) => (typeof date !== "object" && typeof date !== "number") || date.toString() === "Invalid Date" || date.toString() === "NaN";
const isAfter = (date1, date2) => date1.getTime() > date2.getTime();
const isBefore = (date1, date2) => date1.getTime() < date2.getTime();
const isFuture = (date1, date2) => date1.getTime() > date2.getTime();
const isPast = (date1, date2) => date1.getTime() < date2.getUTCTime();
console.log(isValid('2013-01-01'));
console.log(isValid(''));
console.log(isValid(Date.now()));
