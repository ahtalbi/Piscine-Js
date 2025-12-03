const isValid = (date) => {
  if (date instanceof Date) {
    return !isNaN(date.getTime());
  }
  date = new Date(date);
  return !isNaN(date.getTime());
};
const isAfter = (date1, date2) => date1.getTime() > date2.getTime();
const isBefore = (date1, date2) => date1.getTime() < date2.getTime();
const isFuture = (date1, date2) => date1.getTime() > date2.getTime();
const isPast = (date1, date2) => date1.getTime() < date2.getUTCTime();
