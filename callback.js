function fruit(name) {
  console.log(name);
}

// call back function - The call back function in javascript is funcion passed as an argument into another function, intended to be executed after the completion of a specific operation or at a particular point within the receiving function.

function performOperation(value, callback) {
  const result = value * 5;
  callback(result);
}

function displayResult(data) {
  console.log(`The result is ${data}`);
}

performOperation(10, displayResult);
