//simple calculator

function calculator(num1, num2, operator){
    if(operator === "+"){
        return num1 + num2;
    }else if(operator === "-"){
        return num1- num2;
    }else if(operator === "*"){
        return num1 * num2;
    }else if(operator === "/"){
        if(num2 === 0){
            return "Cannot divide by zero";
        }
        return num1 / num2;
    }else if(operator === "%"){
        return num1 % num2;
    }else {
        return "Invalid operator";
    }
}

console.log(calculator(5, 3, "+")); // 8
console.log(calculator(5, 3, "-")); // 2
console.log(calculator(5, 3, "*")); // 15
console.log(calculator(5, 0, "/")); // Cannot divide by zero
console.log(calculator(5, 3, "%")); // 2