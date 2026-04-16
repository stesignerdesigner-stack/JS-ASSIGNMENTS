// ====================== CHAPTER 3 ======================

var age = prompt("Enter your age:");
alert("Chapter 3 - Task 1:\nI am " + age + " years old");

document.write("<h3>Chapter 3 - Task 1</h3>");
document.write("I am " + age + " years old <br><br>");


var visits = prompt("How many times have you visited this site?");
document.write("<h3>Chapter 3 - Task 2</h3>");
document.write("You have visited this site " + visits + " times <br><br>");


var birthYear = 1990;

document.write("<h3>Chapter 3 - Task 3</h3>");
document.write("My birth year is " + birthYear + "<br>");
document.write("Data type of my declared variable is " + typeof birthYear + "<br><br>");


var visitorName = "John Doe";
var productTitle = "T-shirt";
var quantity = 5;
var storeName = "XYZ Clothing store";

document.write("<h3>Chapter 3 - Task 4</h3>");
document.write(visitorName + " ordered " + quantity + " " + productTitle + "(s) on " + storeName + "<br><br>");


// ====================== CHAPTER 4 ======================

var name = "Ali", age = 20, city = "Karachi";

document.write("<h3>Chapter 4 - Task 5 - Legal Variable Names</h3>");
document.write("var name, age1, user_name, $price, _city <br><br>");

document.write("<h3>Chapter 4 - Task 6 - Illegal Variable Names</h3>");
document.write("var 1name, var user name, var @age, var var, var user-name <br><br>");

document.write("<h3>Chapter 4 - Task 7 - Rules for naming JS variables</h3>");

document.write("Variable names can only contain letters, numbers, $ and _.<br>");
document.write("For example: $my_1stVariable<br><br>");

document.write("Variables must begin with a letter, $ or _.<br>");
document.write("For example: $name, _name or name<br><br>");

document.write("Variable names are case sensitive.<br><br>");

document.write("Variable names should not be JS keywords.<br><br>");


// ====================== CHAPTER 5 ======================

// Task 8
var num1 = prompt("Enter first number:");
var num2 = prompt("Enter second number:");

var result = Number(num1) + Number(num2);

document.write("<h3>Chapter 5 - Task 8 - Addition</h3>");
document.write("The sum of " + num1 + " and " + num2 + " is " + result + "<br><br>");


// Task 9
var num1 = prompt("Enter first number:");
var num2 = prompt("Enter second number:");

num1 = Number(num1);
num2 = Number(num2);

document.write("<h3>Chapter 5 - Task 9 - Math Operations</h3>");
document.write("Addition: " + (num1 + num2) + "<br>");
document.write("Subtraction: " + (num1 - num2) + "<br>");
document.write("Multiplication: " + (num1 * num2) + "<br>");
document.write("Division: " + (num1 / num2) + "<br>");
document.write("Modulus: " + (num1 % num2) + "<br><br>");


// Task 10
var num = 10;

document.write("<h3>Chapter 5 - Task 10 - Increment/Decrement</h3>");
document.write("Initial value: " + num + "<br>");

num = num + 3;
document.write("Value after addition: " + num + "<br>");

num = num - 1;
document.write("Value after decrement: " + num + "<br>");

document.write("Remainder: " + (num % 3) + "<br><br>");


// Task 11
var ticketPrice = 600;
var quantity = 5;

var totalCost = ticketPrice * quantity;

document.write("<h3>Chapter 5 - Task 11 - Movie Ticket</h3>");
document.write("Cost of one ticket: " + ticketPrice + "<br>");
document.write("Total cost: " + totalCost + "<br><br>");


// Task 12
var num = 4;

document.write("<h3>Chapter 5 - Task 12 - Multiplication Table of 4</h3>");

document.write(num + " x 1 = " + (num * 1) + "<br>");
document.write(num + " x 2 = " + (num * 2) + "<br>");
document.write(num + " x 3 = " + (num * 3) + "<br>");
document.write(num + " x 4 = " + (num * 4) + "<br>");
document.write(num + " x 5 = " + (num * 5) + "<br>");
document.write(num + " x 6 = " + (num * 6) + "<br>");
document.write(num + " x 7 = " + (num * 7) + "<br>");
document.write(num + " x 8 = " + (num * 8) + "<br>");
document.write(num + " x 9 = " + (num * 9) + "<br>");
document.write(num + " x 10 = " + (num * 10) + "<br><br>");


// Task 13
var celsius = 25;
var fahrenheit = (celsius * 9/5) + 32;

var fahrenheit2 = 70;
var celsius2 = (fahrenheit2 - 32) * 5/9;

document.write("<h3>Chapter 5 - Task 13 - Temperature Converter</h3>");
document.write(celsius + "°C = " + fahrenheit + "°F<br>");
document.write(fahrenheit2 + "°F = " + celsius2 + "°C<br><br>");


// Task 14
var priceItem1 = 500;
var priceItem2 = 300;

var qtyItem1 = 2;
var qtyItem2 = 3;

var shipping = 150;

var totalCost = (priceItem1 * qtyItem1) + (priceItem2 * qtyItem2) + shipping;

document.write("<h3>Chapter 5 - Task 14 - Shopping Receipt</h3>");
document.write("Total Cost: " + totalCost + "<br><br>");


// Task 15
var totalMarks = 500;
var obtainedMarks = 420;

var percentage = (obtainedMarks / totalMarks) * 100;

document.write("<h3>Chapter 5 - Task 15 - Marks Sheet</h3>");
document.write("Percentage: " + percentage + "%<br><br>");


// Task 16
var usd = 10;
var sar = 25;

var totalPKR = (usd * 104.80) + (sar * 28);

document.write("<h3>Chapter 5 - Task 16 - Currency Converter</h3>");
document.write("Total PKR: " + totalPKR + "<br><br>");


// Task 17
var num = 10;

var result = ((num + 5) * 10) / 2;

document.write("<h3>Chapter 5 - Task 17 - Arithmetic</h3>");
document.write("Result: " + result + "<br><br>");


// Task 18
var currentYear = 2026;
var birthYear = 2008;

var age1 = currentYear - birthYear;
var age2 = age1 - 1;

document.write("<h3>Chapter 5 - Task 18 - Age Calculator</h3>");
document.write("They are either " + age1 + " or " + age2 + " years old<br><br>");


// Task 19
var radius = 7;
var pi = 3.142;

var circumference = 2 * pi * radius;
var area = pi * radius * radius;

document.write("<h3>Chapter 5 - Task 19 - Geometrizer</h3>");
document.write("Circumference: " + circumference + "<br>");
document.write("Area: " + area + "<br><br>");


// Task 20
var snack = "Chocolate";
var currentAge = 15;
var maxAge = 60;
var amountPerDay = 2;

var totalNeeded = (maxAge - currentAge) * 365 * amountPerDay;

document.write("<h3>Chapter 5 - Task 20 - Lifetime Supply</h3>");
document.write("You will need " + totalNeeded + " " + snack +
" to last you until the ripe old age of " + maxAge);