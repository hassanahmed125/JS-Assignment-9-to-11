//Ques no: 1 = Write a program to take "city" name as a input from user enter "Karachi", welcome the user like this "Welcome to city of lights"

// var userCity = prompt("Which city do you belong")

// if (userCity === "Karachi") {
//     document.writeln("Welcome to city of lights")
// }

//Ques no: 2 = Write a progrram to take "gender" name as a input from user. 
// If the user is male give the message: "Good Morning Sir"
//If the user is female give the message: "Good Morning Ma'am."

// var userGender = prompt("Morning wish to the user")

// if (userGender === "Male") {
//     document.writeln("Good Morning Sir")
// } else if (userGender === "Female") {
//      document.writeln("Good Morning Ma'm.")
// } 

//Ques no: 4 = Write program to take input remaining fuel in a car (in litres) from user. 
// If the current fuel is less than 0.25 liters show the message "Please refill the fuel in your car"?

//  var userFuel = prompt("Remaining fuel in your car (In litres");
     
//  if (userFuel = ("<= 0.25") ) {
//         document.writeln("Please refill the fuel in your car")
// }
    

/*Q5. Run this script, & check whether alert message would be displayed or not. Record the outputs.

a. var a = 4;
if (++a === 5){
alert("given condition for variable a is true"); }

b. var b = 82;
if (b++ === 83){
alert("given condition for variable b is true"); }

c. var c = 12;
if (c++ === 13){
alert("condition 1 is true");
}
if (c === 13){
alert("condition 2 is true");
}
if (++c < 14){
alert("condition 3 is true");
}
if(c === 14){
alert("condition 4 is true");
}

d. var materialCost = 20000;
var laborCost = 2000;
var totalCost = materialCost + laborCost; if (totalCost === laborCost + materialCost){ alert("The cost equals");
}

e. if (true){ alert("True"); }
if (false){ alert("False"); }

f. if("car" < "cat"){
alert("car is smaller than cat"); }*/


// var a = 4;
// if (++a === 5){
// alert("given condition for variable a is true"); }

// // Explanation:

// // ++a means pre-increment. a becomes 5 before comparison.

// // 5 === 5 ✅ true.

// // ✅ Result:
// // ✅ Alert will show

// // "given condition for variable a is true"


// var b = 82;
// if (b++ === 83){
// alert("given condition for variable b is true"); }


// // Explanation:

// // b++ is post-increment: compare 82, then becomes 83.

// // 82 === 83 ❌ false.

// // ✅ Result:
// // ❌ Alert will NOT show


// var c = 12;
// if (c++ === 13){
// alert("condition 1 is true");
// }
// if (c === 13){
// alert("condition 2 is true");
// }
// if (++c < 14){
// alert("condition 3 is true");
// }
// if(c === 14){
// alert("condition 4 is true");
// }



// // Step by step:

// // Start: c = 12

// // c++ === 13 ➜ compare 12 ➜ false (c becomes 13 after this)
// // ✅ condition 1: ❌ no alert

// // Now c = 13

// // c === 13 ➜ true
// // ✅ condition 2: ✅ shows alert

// // ++c ➜ c = 14

// // 14 < 14 ➜ false
// // ✅ condition 3: ❌ no alert

// // c === 14 ➜ true
// // ✅ condition 4: ✅ shows alert

// // ✅ Results:
// // ✅ Alerts shown:

// // "condition 2 is true"

// // "condition 4 is true"


// var materialCost = 20000;
// var laborCost = 2000;
// var totalCost = materialCost + laborCost;

// if (totalCost === laborCost + materialCost) { 
//     alert("The cost equals");
// }

// // Explanation:

// // totalCost = 20000 + 2000 = 22000

// // laborCost + materialCost = 2000 + 20000 = 22000

// // 22000 === 22000 ✅ true

// // ✅ Result:
// // ✅ Alert will show

// // "The cost equals"


// if (true) { 
//     alert("True"); 
// }
// if (false) { 
//     alert("False"); 
// }

// // ✅ First if: true ➜ ✅ shows alert: "True"
// // ✅ Second if: false ➜ ❌ no alert

// // ✅ Result:
// // ✅ Alert shown:

// // "True"



// if("car" < "cat") {
//     alert("car is smaller than cat"); 
// }

// // Explanation:

// // JS compares strings lexicographically.

// // Both start with "ca", then compare 'r' vs 't':
// // 'r' < 't' ➜ true

// // ✅ Result:
// // ✅ Alert will show

// // "car is smaller than cat"

//   // Take input from user
// var subject1 = +prompt("Enter marks obtained in Subject 1:");
// var subject2 = +prompt("Enter marks obtained in Subject 2:");
// var subject3 = +prompt("Enter marks obtained in Subject 3:");
// var totalMarks = +prompt("Enter total marks:");

//   // Compute total obtained marks
// var obtainedMarks = subject1 + subject2 + subject3;

//   // Compute percentage
//   var percentage = (obtainedMarks / totalMarks) * 100;

//   // Determine grade
// var grade;
// if (percentage >= 80) {
//     grade = "A-one";
// } else if (percentage >= 70) {
//     grade = "A";
// } else if (percentage >= 60) {
//     grade = "B";
// } else if (percentage >= 50) {
//     grade = "C";
// } else {
//     grade = "Fail";
// }

//   // Show results on page
//     document.write("<h3>Marks Sheet</h3>");
//     document.write("Total Marks: " + totalMarks + "<br>");
//     document.write("Marks Obtained: " + obtainedMarks + "<br>");
//     document.write("Percentage: " + percentage.toFixed(2) + "%<br>");
//     document.write("Grade: " + grade + "<br>");

// // Q7. Guess game:
// // Store a secret number (ranging from 1 to 10) in a variable. Prompt user to guess the secret number.
// // a. If user guesses the same number, show “Bingo! Correct answer”.
// // b. If the guessed number +1 is the secret number, show “Close enough to the correct answer”.

// var secretNumber = 7;

// var userGuess = +prompt('Guess the secret number (1-10):');

// if (userGuess === secretNumber) {
//     alert('Bingol correct answer');
// } else if (userGuess + 1 === secretNumber) {
//     alert('Close enough to the correct number');
// } else {
//     alert('Sorry, try again!');
// }


// // Q8. Write a program to check whether the given number is divisible by 3. Show the message to the user if the number is divisible by 3.

// var number = +prompt('Enter a number:')

// if (number % 3 === 0) {
//     alert('The number is divisible by 3.')
// } else {
//     alert('The number is not divisible by 3.')
// }

// // Q9. Write a program that checks whether the given input is an even number or an odd number.

// var number = +prompt('Enter a number');

// if (number % 2 === 0) {
//     alert('The number is even.')
// } else {
//     alert('The number is odd.')
// }

// // Q10. Write a program that takes temperature as input and shows a message based on following criteria
// // a. T > 40 then “It is too hot outside.”
// // b. T > 30 then “The Weather today is Normal.”
// // c. T > 20 then “Today’s Weather is cool.”
// // d. T > 10 then “OMG! Today’s weather is so Cool.”


// var temperature = +prompt('Enter the temperature');

// if (temperature > 40) {
//     alert ('It is to hot outside.')
// } else if (temperature > 30) {
//     alert ('The weather today is normal.')
// }  else if (temperature > 20) {
//     alert ("Today's weather is cool.")
// }  else if (temperature > 10) {
//     alert ("OHGI Today's weather is so cool.")
// } else {
//     alert("It's very cold today!")
// }

// // Q11. Write a program to create a calculator for +,-,*, / & % using if statements. Take the following input:
// // a. First number
// // b. Second number
// // c. Operation (+, -, *, /, %)
// // Compute & show the calculated result to user.


// var firstNumber = +prompt('Enter the first number:');

// var secondNumber = +prompt('Enter the second number:');

// var operation = +prompt("Enter operation(+, -, *, /, %):");

// var result;

// if (operation === "+") {
//     result = firstNumber + secondNumber;
// } else if (operation === "-") {
//     result = firstNumber - secondNumber;
// }  else if (operation === "*") {
//     result = firstNumber * secondNumber;
// }  else if (operation === "/") {
//     if (secondNumber !== 0) {
//     result = firstNumber / secondNumber;
// } else {
//     result = "Error: Division by zero!";
//     }
// } else if (operation === "%") {
//     if (secondNumber !== 0) {
//         result = firstNumber % secondNumber;
//     } else {
//         result = 'Error: Division by zero!';
//     }
// } else {
//     result = 'invalid operationl';
// }

// alert('Result: ' + result);
    