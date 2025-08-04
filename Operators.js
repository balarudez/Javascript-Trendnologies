//Arthimetic Operations

function arithmetic() {
  let a = 10;
  let b = 5;
  console.log(a + b);
  console.log(a - b);
  console.log(a * b);
  console.log(a / b);
  console.log(a ** b);
  console.log(a % b);
  a++;
  console.log(a);
  b--;
  console.log(b);
}

arithmetic();

// Assignment Operator

function assignment() {
  let a = 5;
  let b = 3;
  a += b; // a= a+b;
  console.log(a);
  a -= b;
  console.log(a);
}

assignment();

//Equality Operator

function equality() {
  let a = "10";
  let b = 10;

  console.log(a == b);
  console.log(a === b);
}

equality();

//Comparision Operator

function comparision() {
  let a = 10;
  let b = 15;
  let c = "10";

  console.log(a > b);
  console.log(a < b);
  console.log(a === c);
  console.log(a >= b);
  console.log(a <= c);
  console.log(a != b);
  console.log(a != c);
  console.log(a !== c);
}

comparision();

//logical Operator

function logical() {
  let a = 10;
  let b = 5;
  let c = 1;

  console.log(a == 10 && a > 15);
  console.log(a == 10 || a < 5);
  console.log(!c);
}

logical();

//ternary operator

function ternary() {
  let a = 25;
  let b = 23;
  let c = a === b ? `It's Equal` : `It's Not Equal`;
  console.log(c);
}

ternary();

function ternaryExample() {
  let marks = 70;

  let total = marks > 45 ? `Passed` : `Failed`;
  console.log(total);
}

ternaryExample();

function find() {
  let num = 34;
  let result = num % 2 == 0 ? `Even` : `Odd`;
  console.log(result);
}

find();
