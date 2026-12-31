function add(x, y) {
    return (x + y);
}

function subtract(x, y) {
    return (x - y);
}

function multiply(x, y) {
    return (x * y);
}

function divide(x, y) {
    if (y != 0) {
        return (x / y);
    } else {
        return ("Nice try, bozo, click C to try again")
    }
}

function trivial(x) {
    return x;
}

let storedNumber;
let selectedOperator;
let selectedNumber;
let displayedNumber = "";

function operate(x,y,operator) {
    if (operator != trivial) {
        return operator(x,y);
    }
    else {
        return x;
    }
}

const numberButtons = document.querySelectorAll(".number");
const optionButtons = document.querySelectorAll(".option");
const displayedNumberBox = document.querySelector("#displayed-number");
const storedNumberBox = document.querySelector("#stored-number");


function updateDisplayNumber(event, number) {
    displayedNumber = displayedNumber.concat("", String(number));
    displayedNumberBox.textContent = displayedNumber;
    selectedNumber = Number(displayedNumber);
}

for (const numberButton of numberButtons) {
    numberButton.addEventListener("click", e => (
        updateDisplayNumber(e, Number(numberButton.textContent))
    ));
};

// 

function updateDisplayOperation(event, operator) {
    if (storedNumber) {
        storedNumber = operate(storedNumber, selectedNumber, selectedOperator);
    } else {
        storedNumber = selectedNumber;
    }
    selectedOperator = operator;
    selectedNumber = undefined;
    displayedNumber = "";
    displayedNumberBox.textContent = "[INPUT]";
    storedNumberBox.textContent = storedNumber;
}

optionButtons[4].addEventListener("click", e => updateDisplayOperation(e, add));
optionButtons[2].addEventListener("click", e => updateDisplayOperation(e, multiply));
optionButtons[3].addEventListener("click", e => updateDisplayOperation(e, divide));
optionButtons[5].addEventListener("click", e => updateDisplayOperation(e, subtract));
optionButtons[6].addEventListener("click", e => updateDisplayOperation(e, trivial));

// clear button functionality
function clear(event) {
    storedNumber = undefined;
    selectedOperator = undefined;
    selectedNumber = undefined;
    displayedNumber = "";
    displayedNumberBox.textContent = "[INPUT]";
    storedNumberBox.textContent = "NULL";
}

optionButtons[1].addEventListener("click", e => clear(e));