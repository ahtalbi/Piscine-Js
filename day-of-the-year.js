function dayOfTheYear(date) {
    date = (date instanceof Date ? date : new Date(date));
    return (Math.abs(date) - Math.abs(new Date(`${String(date.getUTCFullYear()).padStart(4, "0")}-01-01`))) / 1000 / 60 / 60 / 24 || 1;
}