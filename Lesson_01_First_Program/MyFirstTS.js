"use strict";
// My First TypeScript Program
function add(a, b) {
    return a + b;
}
// Call the function
let result = add(5, 10);
// Display output in console
console.log("Addition Result:", result);
console.log("Hello World!");
// Display result on webpage
document.getElementById("result").innerHTML =
    "Addition Result: " + result;
