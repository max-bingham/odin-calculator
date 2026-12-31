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

