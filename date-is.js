const isValid = (date) => {
    if (date instanceof Date) {
        return !isNaN(date.getTime());
    }
    if (typeof date === "number") {
        return !isNaN(date) && !isNaN(new Date(date).getTime());
    }
    return false;
};

const isAfter = (date1, date2) => {
    if (!isValid(date1) || !isValid(date2)) return false;
    const d1 = date1 instanceof Date ? date1 : new Date(date1);
    const d2 = date2 instanceof Date ? date2 : new Date(date2);
    return d1.getTime() > d2.getTime();
};

const isBefore = (date1, date2) => {
    if (!isValid(date1) || !isValid(date2)) return false;
    const d1 = date1 instanceof Date ? date1 : new Date(date1);
    const d2 = date2 instanceof Date ? date2 : new Date(date2);
    return d1.getTime() < d2.getTime();
};

const isFuture = (date) => {
    if (!isValid(date)) return false;
    const d = date instanceof Date ? date : new Date(date);
    return d.getTime() > Date.now();
};

const isPast = (date) => {
    if (!isValid(date)) return false;
    const d = date instanceof Date ? date : new Date(date);
    return d.getTime() < Date.now();
};