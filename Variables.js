//Let
//Let is a block scope, where we cannot redeclare variable but we can reassign the variable and it doesnot support hoisting
let a = 10;
a = 20;

console.log(a);
console.log(apple);
const apple = "red";

// Const : It is block scope, where we cannot redeclare and reassign and it also doesnot support the hoisting

const b = 10;

console.log(tomato);
const tomato = "red";

//var : It is a Function scope, where we can redclare and reassign the variable and it also supports the hoisting

var c = 20;

console.log(watermelon);
var watermelon = "fruit";
