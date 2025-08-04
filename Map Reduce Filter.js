//MAP

let num = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

let sum = num.map((el) => el + 5);
console.log(sum);

const numbers = [1, 2, 3, 4];
const filteredNumbers = numbers.map((num, index) => {
  if (index < 3) {
    return num;
  }
});

console.log(filteredNumbers);

//filter

let even = num.filter((el) => el % 2 == 0);
console.log(even);

//reduce

const arr = [1, 2, 3, 4];
const result = arr.reduce((acc, element, index, array) => {
  console.log(acc, element, index, array);
  return acc + element;
}, 0);

console.log(result);

//take an array with 6 names
//filter and print the names with lenght >3
// with map give the uppercase to array names

let array1 = ["Bala", "Nithin", "sai", "Kutty", "Arun", "Elambaruthi"];

let filteredNames = array1.filter((element) => {
  return element.length > 3;
});

console.log(filteredNames);

let upperCasedNames = array1.map((element) => {
  return element.toUpperCase();
});

console.log(upperCasedNames);
