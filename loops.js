for (let i = 0; i < 10; i++) {
  console.log(i);
}

let a = 0;

for (let i = 0; i <= 10; i++) {
  a = a + i;
  console.log(a);
}

console.log(`The Sum Total is ${a}`);

//Loop Task in Array
let arr = [1, 2, 3, 4, 5, 6];
let sum = 0;

for (let i = 0; i < arr.length; i++) {
  sum = arr[i] + sum;
}

console.log(sum);

//Loop Task in String

let str = "happy";

for (let i = 0; i < str.length; i++) {
  console.log(str[i]);
}

//palindrome task using strings

let string = "racecar";
let reversedString = string.split("").reverse().join("");
console.log(reversedString);

if (string === reversedString) {
  console.log(`The given strings are palindrome`);
} else {
  console.log(`The given strings are palindrome`);
}

//palindrome task using loops
let string1 = "radar";
let reversedString1 = "";

for (let i = string1.length - 1; i >= 0; i--) {
  reversedString1 += string1[i];
}

if (string1 === reversedString1) {
  console.log(`The given strings are palindrome`);
} else {
  console.log(`The given strings are palindrome`);
}

//loops task.js

let array = ["India", "England", "Australia", "China", "USA"];

for (let i = 0; i < array.length; i++) {
  console.log(array[i]);
}

let string2 = "Balamurali";
let reversedString2 = "";

for (let i = string2.length - 1; i >= 0; i--) {
  reversedString2 += string2[i];
}
console.log(reversedString2);

for (let i = 1; i <= 5; i++) {
  console.log(`${i}*5=${i * 5}`);
}
