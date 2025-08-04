if (10 > 5) {
  console.log("10 is greater than 5");
} else if (10 < 5) {
  console.log("10 is lesser than 5");
} else {
  console.log("10 is nor lesser or greater");
}

//Switch Statement

let dayOfWeek = new Date().getDay;
let dayName;

switch (dayOfWeek) {
  case 0:
    dayName = "Sunday";
    break;
  case 1:
    dayName = "Monday";
    break;
  case 2:
    dayName = "Tuesday";
    break;
  case 3:
    dayName = "Wednesday";
    break;
  case 4:
    dayName = "Thursday";
    break;
  case 5:
    dayName = "Friday";
    break;
  case 6:
    dayName = "Saturday";
    break;
  default:
    dayName = "unkown ";
}

console.log(`Today is ${dayName}`);
