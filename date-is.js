const isValid = (date) => new Date(date).toString() !== "Invalid Date";
const isAfter = (date1, date2) => date1.getTime() > date2.getTime();
const isBefore = (date1, date2) => date1.getTime() < date2.getTime();
const isFuture = (date1, date2) => date1.getTime() > date2.getTime();
const isPast = (date1, date2) => date1.getTime() < date2.getUTCTime();
console.log(isValid(""));
