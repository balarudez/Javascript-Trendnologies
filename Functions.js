// Function Declaration

function greet(name, age) {
  console.log(`Hi all, Myself ${name} and my age is ${age}`);
}

greet("Balamurali", 26);

// Function Expression or Anonymous Function

var greet1 = function (name, age) {
  console.log(`Hi all, Myself ${name} and my age is ${age}`);
};

greet1("Murugesan", 56);

// Arrow Function: Found after Es6 version which is shorter form or syntax of function

const sum = (a, b) => {
  console.log(a + b + a * b);
};
sum(10, 20);

//IIFE- Immediately Invoked Function Expression

(function () {
  console.log("Immediately Invoked Function");
})();
