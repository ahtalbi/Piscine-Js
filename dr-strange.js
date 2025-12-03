const newWeek = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
  "secondMonday",
  "secondTuesday",
  "secondWednesday",
  "secondThursday",
  "secondFriday",
  "secondSaturday",
  "secondSunday"
];

function addWeek(date) {
    date = new Date(date);
    nd = new Date(date).setUTCDate(1);
    nd = (Math.abs(nd)-Math.abs(date)) / 1000 / 60 / 60 / 24;
    return extendedWeek[nd];
}

const timeTravel = ({date, hour, minute, second}) => {date.setUTCHours(hour, minute, second); return date};
