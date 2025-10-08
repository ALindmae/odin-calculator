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
let newOperation = false;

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


function displayDigits () {
    let buttonContainer = document.querySelector('.button-container');
    let display = document.querySelector('.display');


    buttonContainer.addEventListener('click', (e) => {
        if (e.target.textContent == 'C') {
            display.textContent = "0";
            number1 = "";
            number2 = "";
            operator = "";
        }
        else if (e.target.classList.contains('digit')){
            if (!operator && !number1 && !number2) display.textContent = e.target.textContent;
            if (!operator) {
                if (newOperation || !(number1)) {
                    display.textContent = e.target.textContent;
                    number1 = e.target.textContent;
                    newOperation = false;
                }
                else {
                    display.textContent += e.target.textContent;
                    number1 += e.target.textContent;
                }
            }
            else {
                display.textContent += e.target.textContent;
                if (number2) number2 += e.target.textContent;
                else number2 = e.target.textContent;
            }
        }

        else if (e.target.classList.contains('operator')) {
            if ( number1 && !number2 && e.target.textContent != "=") {
                if (!operator) {
                    display.textContent += e.target.textContent;
                    operator = e.target.textContent;
                }
                else {
                    display.textContent = display.textContent.slice(0,-1) + e.target.textContent;
                    operator = e.target.textContent;
                }
            }

            else if (number1 && number2) {
                if (number2.split('').every(digit => digit === "0") && operator == '/')
                {
                    window.alert('Can not perform division with 0');
                    display.textContent = display.textContent.replace(number2,"");
                    number2 = "";
                }
                else if ( e.target.textContent == "=") {
                    result = operate(operator, Number(number1), Number(number2));
                    result = Math.round(result * 1000) / 1000;
                    display.textContent = result;
                    number1 = result;
                    number2 = "";
                    operator = "";
                    newOperation = true;
                }
                else {
                    result = operate(operator, Number(number1), Number(number2));
                    number1 = result;
                    number2 = "";
                    display.textContent += e.target.textContent;
                    operator = e.target.textContent;
                }
            }

        }
    });
}


displayDigits();