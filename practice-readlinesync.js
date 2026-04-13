const readline = require('readline-sync');
let name = readline.question("What is your name? ");
console.log("Hello, " + name + "! Welcome to the quiz. ");

// Ask 5 questions
let question1 = readline.question("1. What data type is the value true? ");
let question2 = readline.question("2. What is the result of 5 + '5'? ");
let question3 = readline.questionInt("3. Enter a number: "); // number input
let question4 = readline.question("4. What operator is used for multiplication in JavaScript? ");
let question5 = readline.question("5. What is the data type of 'Hello'? ");

// Printing answers back to user
console.log("--- Your Answers ---");
console.log("1. " + question1);
console.log("2. " + question2);
console.log("3. " + question3);
console.log("4. " + question4);
console.log("5. " + question5);

// Optional: Ending message
console.log(" Thanks for taking the quiz, " + name + "!" );