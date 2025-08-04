let arr = [1, 2, 3, 4, 5];
console.log(arr[0]);

let fruits = ["apple", "orange", "banana", "papaya", "grapes"];
fruits.push("kiwi");
console.log(fruits);

fruits.pop();
console.log(fruits);

fruits.shift();
console.log(fruits);

fruits.unshift("bluberry");
console.log(fruits);

let fruits1 = ["apple", "orange", "banana", "papaya", "grapes"];

console.log(fruits1.slice(0, 3));

fruits1.splice(1, 1, "strawberry");
console.log(fruits1);

console.log(fruits1.includes("apple"));

console.log(fruits1.concat(arr));

console.log(fruits1.indexOf("strabwerry"));

console.log(fruits1.lastIndexOf("strabwerry"));

console.log(fruits1.sort());

console.log(fruits1.reverse());
