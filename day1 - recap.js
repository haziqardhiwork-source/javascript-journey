// variables + if
let score = 40;

if(score >= 50){
    console.log("you passed");
}else {
    console.log("you failed");
}

//loops
for (let i = 2; i<= 4; i++){
    console.log(i);
}

//fix bugs
let num = 5;

if(num === 10){//need to use === for comparison
    console.log("ten");
}else{//need to add else statement
    console.log("not ten");
}

//function
function multiply(a, b){
    return a*b;
}

let result = multiply(2,3);
console.log(result);

//check if number positive or negative
function checkNumber(num){
    if(num > 0){
        return "positive";
    } else if (num < 0) {
        return "negative";
    } else{
        return "zero";
    }
}

console.log(checkNumber(6));
console.log(checkNumber(-3));
console.log(checkNumber(0));