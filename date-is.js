const isValid = (date) => {
    if (date instanceof Date) {
        return !isNaN(date.getTime());
    }
    if (typeof date === "number") {
        return !isNaN(date) && !isNaN(new Date(date).getTime());
    }
    return false;
};
const isAfter  = (date1, date2) => date1 instanceof Date && date2 instanceof Date && date1.getTime() > date2.getTime();
const isBefore = (date1, date2) => date1 instanceof Date && date2 instanceof Date && date2.getTime() > date1.getTime();
const isFuture = (date) => date instanceof Date && !isNaN(date.getTime()) && date.getTime() > Date.now();
const isPast   = (date) => date instanceof Date && !isNaN(date.getTime()) && date.getTime() < Date.now();