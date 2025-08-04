"hello world";
"hello world";
let str = "hello world \n  hello all \t Hi all";
console.log(str);

let string = `Hello all
This is Balamurali`;
console.log(string);

//String Methods

let str1 = `Welcome TO Chennai`;

console.log(str1.length);
console.log(str1.toUpperCase);
console.log(str1.toLowerCase);
console.log(str1.charAt(3));
console.log(str1.indexOf("e"));
console.log(str1.lastIndexOf("e"));
console.log(str1.includes("Chennai"));
console.log(str1.slice(0, 6));
console.log(str1.replace("Chennai", "Sirkali"));

let a = "      Javascript";

console.log(a);
console.log(a.trim());

let b = "!";

console.log(str1.concat(b));

console.log(str1.startsWith("Welcome"));
console.log(str1.endsWith("Chennai"));

let charArray = str1.split("");
console.log(charArray);

charArray.reverse();
console.log(charArray);

console.log(charArray.join(""));
