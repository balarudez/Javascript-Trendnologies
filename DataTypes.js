// primitive datatypes
//string
let a1 = "bala";
console.log(a1, typeof a1);

//number
let num = 18;
console.log(num, typeof num);

//boolean
let boole = true;
console.log(boole, typeof boole);

//undefined
let un;
console.log(un, typeof un);

//bigint
let bigint = 12323232312n;
console.log(bigint, typeof bigint);

//null
let nu = null;
console.log(nu, typeof nu);

// Non primitive Data types

//array
let arr = ["apple", 1, true];
console.log(arr, typeof arr);

//object
let obj = {
  name: "Balamurali",
  age: "26",
};

console.log(Object, typeof obj);

//function
function sample() {
  console.log("Hello All");
}

sample();
console.log(typeof sample);
