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
    let nd = new Date(date).setUTCDate(1);
    nd = (Math.abs(nd)-Math.abs(date)) / 1000 / 60 / 60 / 24;
    return newWeek[nd];
}

console.log(addWeek(new Date('0001-01-01'))) // Output: Monday
console.log(addWeek(new Date('0001-01-02'))) // Output: Tuesday
console.log(addWeek(new Date('0001-01-07'))) // Output: Sunday
console.log(addWeek(new Date('0001-01-08'))) // Output: secondMonday
console.log(addWeek(new Date('0001-01-09'))) // Output: secondTuesday


const timeTravel = ({date, hour, minute, second}) => {date.setUTCHours(hour, minute, second); return date};
