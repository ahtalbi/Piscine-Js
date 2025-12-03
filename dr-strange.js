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
    const target = new Date(date);
    let current = new Date('0001-01-01T00:00:00Z');
    let count = 0;
    while (current < target) {
        current.setUTCDate(current.getUTCDate() + 1);
        count++;
    }
    return newWeek[count % 14];
}

const timeTravel = ({date, hour, minute, second}) => {date.setUTCHours(hour, minute, second); return date};
