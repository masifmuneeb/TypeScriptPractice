
// QA Registration Form Test Data

let userName: string = "TestUser";
let userAge: number = 25;
let emailVerified: boolean = true;
let accountBalance: number = 1500.50;

// Print test data
console.log("===== Registration Test =====");

console.log("Username:", userName);
console.log("Age:", userAge);
console.log("Email Verified:", emailVerified);
console.log("Account Balance:", accountBalance);

// Simple validation
if (userAge >= 18) {
    console.log("Age Validation: PASS");
} else {
    console.log("Age Validation: FAIL");
}

if (emailVerified === true) {
    console.log("Email Validation: PASS");
} else {
    console.log("Email Validation: FAIL");
}
