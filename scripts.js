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
    return (x / y);
}

let storedNumber;
let selectedOperator;
let selectedNumber;
let displayedNumber = "";

function operate(x,y,operator) {
    return operator(x,y);
}

const numberButtons = document.querySelectorAll(".number");
const optionButtons = document.querySelectorAll(".option");
const displayedNumberBox = document.querySelector("#displayed-number");
const storedNumberBox = document.querySelector("#stored-number");


function updateDisplayNumber(event, number) {
    displayedNumber = displayedNumber.concat("", String(number));
    displayedNumberBox.textContent = displayedNumber
    selectedNumber = Number(displayedNumber);
}

for (const numberButton of numberButtons) {
    numberButton.addEventListener("click", e => (
        updateDisplayNumber(e, Number(numberButton.textContent))
    ));
};

// 

function updateDisplayOption(event, operator) {
    if (selectedNumber) {
        if (storedNumber) {
            storedNumber = operate(storedNumber, selectedNumber, selectedOperator);
        } else {
            storedNumber = selectedNumber;
        }
        selectedOperator = operator;
        selectedNumber = undefined;
        storedNumberBox.textContent = storedNumber;
        displayedNumber = "";
        displayedNumberBox.textContent = "[]";
        console.log("storedNumber: " + storedNumber);
    } else {
        displayedNumberBox.textContent = "Enter a number before operating";
    }
}

function updateDisplayEquals(event) {
    if (selectedNumber) {
        if (storedNumber) {
            storedNumber = operate(storedNumber, selectedNumber, selectedOperator);
        } else {
            storedNumber = selectedNumber;
        }
        selectedOperator = undefined;
        selectedNumber = undefined;
        storedNumberBox.textContent = storedNumber;
        displayedNumber = "";
        displayedNumberBox.textContent = storedNumber;
        console.log("storedNumber: " + storedNumber);
    } else {
        displayedNumberBox.textContent = "Enter a number before calculating";
    }
}

optionButtons[2].addEventListener("click", e => updateDisplayOption(e, multiply));
optionButtons[3].addEventListener("click", e => updateDisplayOption(e, divide));
optionButtons[4].addEventListener("click", e => updateDisplayOption(e, add));
optionButtons[5].addEventListener("click", e => updateDisplayOption(e, subtract));
optionButtons[6].addEventListener("click", e => updateDisplayEquals(e));

// clear button functionality
function clear(event) {
    storedNumber = undefined;
    selectedOperator = undefined;
    selectedNumber = undefined;
    displayedNumber = "";
    displayedNumberBox.textContent = "[]";
    storedNumberBox.textContent = "NULL";
}

optionButtons[1].addEventListener("click", e => clear(e));