function dayOfTheYear(date) {
    date = (date instanceof Date ? date : new Date(date));
    return (date - new Date(Date.UTC(date.getUTCFullYear(), 0, 1))) / 1000 / 60 / 60 / 24;
}