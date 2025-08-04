//Odd or even Task
n = 6;

if (n % 2 == 0) {
  console.log("The number is even");
} else {
  console.log("The number is odd");
}

/*Create a Function And Pass Parameter for name,age,mark of (tamil,english,maths,science, socialScience)
pass the name in lowercase and convert into in uppercase
find total and percentage of marks:
output
Name:shalini
Age:15
Total Mark:435
Percentage: 90%

and IF condition should be there 

if the percentage is 
91-100(excellent)
71-90(Very Good)
51-70(Good)
36-50(Average)
else-fail
*/

function studentInfo(name, age, tamil, english, maths, science, socialScience) {
  const studentName = name.toUpperCase();

  const total = tamil + english + maths + science + socialScience;
  const percentage = (total / 500) * 100;

  console.log(`Name: ${studentName}`);
  console.log(`Age: ${age}`);
  console.log(`Total Mark: ${total}`);
  console.log(`Percentage: ${percentage} %`);

  if (percentage >= 91 && percentage <= 100) {
    console.log("Performance: Excellent");
  } else if (percentage >= 71 && percentage <= 90) {
    console.log("Performance: Very Good");
  } else if (percentage >= 51 && percentage <= 70) {
    console.log("Performance: Good");
  } else if (percentage >= 36 && percentage <= 50) {
    console.log("Performance: Average");
  } else {
    console.log("Performance: Fail");
  }
}

studentInfo("shalini", 15, 90, 85, 88, 86, 86);

// Switch Task

let a = 12;
let b = 14;
let operator = "+";

switch (operator) {
  case "+":
    console.log(a + b);
    break;
  case "-":
    console.log(a - b);
    break;
  case "*":
    console.log(a * b);
    break;
  case "/":
    console.log(a / b);
    break;
  case "%":
    console.log(a % b);
    break;
  default:
    console.log(`No or Wrong Value is passed in the operator`);
}

// function studentReport(name, age, tamil, english, maths, science, socialScience) {
//   // Convert name to uppercase
//   const upperName = name.toUpperCase();

//   // Calculate total and percentage
//   const total = tamil + english + maths + science + socialScience;
//   const percentage = (total / 500) * 100;

//   // Determine performance
//   let performance = "";
//   if (percentage >= 91 && percentage <= 100) {
//     performance = "Excellent";
//   } else if (percentage >= 71 && percentage <= 90) {
//     performance = "Very Good";
//   } else if (percentage >= 51 && percentage <= 70) {
//     performance = "Good";
//   } else if (percentage >= 36 && percentage <= 50) {
//     performance = "Average";
//   } else {
//     performance = "Fail";
//   }

//   // Return output as object
//   return {
//     Name: upperName,
//     Age: age,
//     TotalMark: total,
//     Percentage: Math.round(percentage) + "%",
//     Performance: performance
//   };
// }

// // Example call
// const result = studentReport("shalini", 15, 90, 85, 88, 86, 86);
// console.log(result);

function studentReport(
  name,
  age,
  tamil,
  english,
  science,
  maths,
  socialScience
) {
  const studentName = name.toUpperCase();
  const total = tamil + english + science + socialScience + maths;
  const percentage = (total / 500) * 100;

  console.log(`Name : ${studentName}`);
  console.log(`Age : ${age}`);
  console.log(`TotalMark : ${total}`);
  console.log(`Percentage : ${percentage}`);

  if (percentage >= 91 && percentage <= 100) {
    console.log(`Performance of the student is Excellent`);
  } else if (percentage >= 71 && percentage <= 90) {
    console.log(`Performance of the student is very good`);
  } else if (percentage >= 51 && percentage <= 70) {
    console.log(`Performance of the student is good`);
  } else if (percentage >= 36 && percentage <= 50) {
    console.log(`Performance of the student is average`);
  } else {
    console.log(`The student has failed`);
  }
}

studentReport("shalini", 14, 100, 99, 99, 100, 100);
