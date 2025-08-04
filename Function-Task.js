/*Task 1
Create A Function Called calculateArea 
It Should Take Two Parameters: Length and Width
It Should Return The Area (Length*width)
*/

function calculateArea(length, width) {
  console.log(`The total calculated area is ${length * width}`);
}

calculateArea(10, 4);

/*Task 2
Create A Function Called calculateResult 
It Should Take Five Parameters (Marks of 5 Subjects)
It Should Return The Total Marks ((Tamil + English + Maths + Science + Social Science)/500*100)
*/

function calculateResult(tamil, english, maths, science, socialScience) {
  console.log(
    `The Total Mark Percentage is ${
      ((tamil + english + maths + science + socialScience) / 500) * 100
    }`
  );
}

calculateResult(93, 95, 88, 72, 86);
