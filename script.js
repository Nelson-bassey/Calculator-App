// script.js
let displayElement = document.getElementById('display');
let currentExpression = '';

// Adds a number to the screen
function appendNumber(num) {
    // Prevent adding multiple decimals in a single number chunk
    if (num === '.' && currentExpression.includes('.')) {
        let parts = currentExpression.split(/[\+\-\*\/\%]/);
        let lastPart = parts[parts.length - 1];
        if (lastPart.includes('.')) return;
    }

    currentExpression += num;
    updateDisplay();
}

// Adds an operator (+, -, *, /, %) to the screen
function appendOperator(operator) {
    // Prevent adding an operator if the expression is empty
    if (currentExpression === '') return;

    // Prevent adding consecutive operators
    const lastChar = currentExpression.slice(-1);
    if (['+', '-', '*', '/', '%'].includes(lastChar)) {
        // Replace the last operator with the new one
        currentExpression = currentExpression.slice(0, -1) + operator;
    } else {
        currentExpression += operator;
    }

    updateDisplay();
}

// Clears the entire screen
function clearDisplay() {
    currentExpression = '';
    updateDisplay();
}

// Calculates the final result
function calculate() {
    if (currentExpression === '') return;

    try {
        // We use the Function constructor as a safer alternative to eval() 
        // for evaluating mathematical string expressions
        let result = new Function('return ' + currentExpression)();

        // Handle dividing by zero
        if (!isFinite(result)) {
            throw new Error("Division by zero");
        }

        // Round to 8 decimal places to avoid floating point math errors (like 0.1 + 0.2 = 0.30000000000000004)
        result = Math.round(result * 100000000) / 100000000;

        currentExpression = result.toString();
        updateDisplay();
    } catch (error) {
        currentExpression = 'Error';
        updateDisplay();
        // Reset the calculator after a brief delay so the user can see the "Error" message
        setTimeout(() => {
            clearDisplay();
        }, 1500);
    }
}

// Updates the HTML element with the current expression
function updateDisplay() {
    // If the expression is empty, show '0'
    displayElement.innerText = currentExpression === '' ? '0' : currentExpression;
}