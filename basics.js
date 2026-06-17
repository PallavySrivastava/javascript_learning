// Learning JavaScript Basics

var city = "Delhi";
let age = 20;
const name = "Pallavy Srivastava";

console.log("Name:", name);
console.log("Age:", age);
console.log("City:", city);

age = 22;
city = "Mumbai";

console.log("Updated Age:", age);
console.log("Updated City:", city);

let marks = 80;

if (marks >= 75) {
  console.log("Good Performance");
} else {
  console.log("Need Improvement");
}

let skills = ["HTML", "CSS", "JavaScript"];

for (let i = 0; i < skills.length; i++) {
  console.log("I am learning", skills[i]);
}

function greet(studentName) {
  return "Hello " + studentName;
}

console.log(greet(name));