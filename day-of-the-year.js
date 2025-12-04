function dayOfTheYear(date) {
    date = (date instanceof Date ? date : new Date(date));
    return (date.getTime() - new Date(`${String(date.getUTCFullYear()).padStart(4, "0")}-01-01`).getTime()) / 1000 / 60 / 60 / 24 + 1;
}