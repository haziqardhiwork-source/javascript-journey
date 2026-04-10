//print statement
console.log("hello haziq"); 

//variables
let firstName = "farhan";
const myAge = 23; 
console.log(firstName);
console.log(myAge);

// conditional statement - if else statement
let number = 4;

if (number < 5) {
    console.log("number is smaller than 5");
}else {
    console.log("number is more than or equal to 5");
}

//conditional statement - else if statement
let age = 16;

if (age < 18) {
    console.log("you're under age");
}else if (age >= 18 && age < 60){
    console.log("you're an adult");
}else {
    console.log("you're an elderly");
}

//check number is even or odd
let num = 15;

if(num % 2 === 0){
    console.log(num + " is an even number");
}else {
    console.log(num + " is an odd number");
}

// Use if when you want to:
// Make decisions
// Filter values
// Control behavior

//loop - for loop
for(let i = 1; i < 6; i++){
    console.log(i);
}

for(let j = 1; j <= 10; j++){
    console.log(j);
}

for(let k = 10; k >= 1; k--){
    console.log(k);
}

for(let z = 2; z <= 20; z += 2){
    console.log(z);
}

for(let x = 0; x <= 10; x++){
    if(x === 6){
        break;//stop at 5
    }
    console.log(x);
}

for(let x = 0; x <= 10; x++){
    if(x === 6){
        continue;//skip 6
    }
    console.log(x);
}

// Use a loop when you want to:    
// Count numbers
// Go through a list/array
// Repeat actions
// get results until a condition is met

//function
function greet(name){
    console.log("hello " + name + "! How are you?");
}

greet("haziq");
greet("farisa");

//return a value from a function
function sum(a, b){
    return a + b;
}

console.log(sum(5, 9));// call the function and print the result
//@
let result = sum(10, 15);// declare a variable to store the result
console.log(result);

//function to check if a number is even or odd
function numberType(num){
    if(num % 2 === 0){
        return "even";
    }else {
        return "odd";
    }
}

let type = numberType(8);
console.log("8 is an " + type + " number");

let type2 = numberType(17);
console.log("17 is an " + type2 + " number");

//Combine all variables, conditionals, loops, and functions to create a simple program
function checkNumbers(){
    for(let i = 1; i <= 10; i++){
        if(i % 2 === 0){
            console.log(i + " is even");
        }else {
            console.log(i + " is odd");
        }
}

}

checkNumbers();

//if we set a parameter
function checkNumber(a,b){
    for(let i = a; i <= b; i++){
        if(i % 2 === 0){
            console.log(i + " is even");
        }else {
            console.log(i + " is odd");
        }
}
}

checkNumber(3,7);

//if divisible by 3 and 5
function checkDivisible(num){
    if(num % 3 === 0 && num % 5 === 0){
        console.log("fizzbuzz");
    }else if(num % 3 === 0){
        console.log("fizz");
    }else if(num % 5 === 0){
        console.log("buzz")
    }else {
        console.log("off");
    }
}

checkDivisible(15);
checkDivisible(9);
checkDivisible(10);
checkDivisible(7);

//check if number is smaller or greater than 10
function checkSize(num){
    for(let i = 0; i <= num; i++){
        if(i < 10){
            console.log(i + " is smaller than 10");
        }else if(i === 10){
            console.log(i + " is equal to 10");
        }else {
            console.log(i + " is greater than 10");
        }
    }
}
checkSize(12);
checkSize(8);