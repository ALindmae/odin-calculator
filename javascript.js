function add (a,b) {
    return a+b;
};

function subtract (a, b) {
    return a - b;
};

function multiply (a,b) {
    return a * b;
}

function divide (a,b) {
    return a / b;
}

let number1;
let number2;
let operator;
let lastInputType;

function operate(operator, number1, number2) {
    switch (operator) {
        case "+":
            return add(number1, number2);
        case "-":
            return subtract(number1, number2);
        case "*":
            return multiply(number1, number2);
        case "/":
            return divide(number1, number2);
    }
}

let clearButton = document.querySelector("#button-clear");
clearButton.onclick = () => {
    let display = document.querySelector('.display');
    display.textContent = "0";
    number1 = "";
    number2 = "";
    operator = "";
    lastInputType = "";
};


function displayDigits () {
    let digits = document.querySelector('.operand-container');
    let display = document.querySelector('.display');
    let operators = document.querySelector('.operator-container');

    digits.addEventListener('click', (e) => {
        if (!operator && !number1 && !number2) display.textContent = e.target.textContent;
        if (!operator) {
            if (number1) {
                display.textContent += e.target.textContent;
                number1 += e.target.textContent;
            }
            else {
                display.textContent = e.target.textContent;
                number1 = e.target.textContent;
            }
        }
        else {
            display.textContent += e.target.textContent;
            if (number2) number2 += e.target.textContent;
            else number2 = e.target.textContent;
        }
        lastInputType = 'number';
    });


    operators.addEventListener('click', (e) => {
        if ( number1 && e.target.textContent != "=") {
            if (lastInputType === 'number') {
                display.textContent += e.target.textContent;
                operator = e.target.textContent;
            }
            else {
                display.textContent = display.textContent.slice(0,-1) + e.target.textContent;
                operator = e.target.textContent;
            }
            lastInputType = 'operator';
        }
        else if (number1 && number2) {
            if (number2 == '0' && operator == '/')
            {
                window.alert('Can not perform division with 0');
                number2 = "";
                display.textContent = display.textContent.slice(0,-2);
            }
            else if ( e.target.textContent == "=") {
                result = operate(operator, Number(number1), Number(number2));
                result = Math.round(result * 1000) / 1000;
                display.textContent = result;
                number1 = result;
                number2 = "";
                operator = "";
                lastInputType = "number";
            }
            else {
                number1 = operate(operator, Number(number1), Number(number2));
                number2 = "";
            }
        }
    }); 
}


displayDigits();