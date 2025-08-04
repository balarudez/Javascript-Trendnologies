//for in-For in is used to iterate the  values or data

let obj = {
  name: "Shalu",
  age: 10,
};

for (let key in obj) {
  console.log(`${key} : ${obj[key]}`);
}

//for of

let arr = [1, 2, 3, 4, 5];

for (let print of arr) {
  console.log(print);
}

//for each

let arr1 = [1, 2, 3, 4, 5];
arr1.forEach((val, ind, ar) => {
  console.log(val, ind, ar);
});
