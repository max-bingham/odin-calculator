# odin-calculator
This is my solution to [this](https://www.theodinproject.com/lessons/foundations-calculator) odin project assignment. It is a virtual calculator that users can operate through their browser.

## Step 1
First we define functions in `scripts.js` that map pairs of numbers to single numbers (add, subtract, multiply and divide). We link this script file to `index.html` and preemptively link `styles.css` as well.

## Step 2
Define global variables that will correspond to the number held in the calculators memory (or the first number the user inputs), the operator the user will select, and the number the user wants to operate on.

## Step 3
Define a function `operate()` that takes an ordered pair of numbers and one of our operation functions and computes the action of that function on the ordered pair.

## Step 4
Create the visual layout of the calculator in HTML, it comprises of buttons and a container for the display.

I've used nested `div` elements to resemble the common layout of a physical calculator, and filled the display container with some numbers as a placeholder.

## Step 5
Create functions that update the global variables when clicked. Update the display appropriately when buttons are clicked. 

We need to consider the logic of the script now, when you are typing on a calculator, the number you're currently typing in is displayed. When you select an operator (+,-,/ or X) that number is then stored, as is your chosen operation. You then type a new number that is displayed. 

You can either choose a new operator (like doing 2+2+2+2-...) or select `=`. When sequencially introducing new operators, `storedNumber` should be updated to represent the result of previous calculations.

Let's go through the logic of calculating $(A \times B) + C$ in terms of our variables:

- User selects A, `selectedNumber = A` and display reads A
- User selects $\times$, `storedNumber = A` and `selectedOperator = multiply()`, display is cleared
- User selects B, `selectedNumber = B` and display reads B
- User selects $+$, `storedNumber = multiply(A,B)` and `selectedOperator = add()` and the display now reads the outcome of the operation that occurred
- User selects C, `selectedNumber = C` and display now reads C (clears then displays)
- User selects $=$, now the display should contain the outcome of
```js
operate(storedNumber, selectedNumber, selectedOperator)
```
which is
```js
add(multiply(A,B),C)
```
- The user may then continue to operate on this answer, so we would then expect
```js
storedNumber = operate(storedNumber, selectedNumber, selectedOperator)
```
whenever `=` is selected.

This suggests introducing a new string valued variable which is to be displayed and continuously updated with user input. All the logic is contained in the previously defined variables, but the display works differently. The `=` option has a different behaviour to the arithmetic operators.

**Note**: the process of *selecting* the numbers A, B and C is non trivial. Selecting A could involve hitting multiple number buttons. 

**Idea**: Define the display variable, this is string valued and is made by concatenating string numbers as the user hits number buttons. When a user selects an option button, that string is converted into an integer and assigned to `storedNumber`. I will define this as `displayedNumber`.

The way I want the display to work will probably change from here, but the logic for the other 3 variables seems good.

### 5.1 Implementing the logic
I think it will be useful for debugging to split the display in half, so that `storedNumber` is visible as well as `displayedNumber`. I'll add two `<div>` elements to the display container.

The first step when doing a calculation is to start typing numbers, so we need to update `displayedNumber` whenever a button is pressed, and we need to make the `textContent` of the `displayed-number` container equal to this whenever a button is pressed.

number button click -> update `displayedNumber` -> write to displayed-number container -> update `selectedNumber`

This will need an event listener for all the number buttons.

Naturally, I'll create JavaScript variables for all the buttons and display containers. 

Due to the way I structured my page, when I pass 
```js
const numberButtons = document.querySelectorAll(".number");
```
the first node in this NodeList corresponds to the number 7. Here is some code that adds functionality to the 7 button, updating `displayedNumber` and `selectedNumber`:
```js
function updateDisplay(event, number) {
    displayedNumber = displayedNumber.concat("", String(number));
    displayedNumberBox.textContent = displayedNumber
    selectedNumber = Number(displayedNumber);
    // console.log(displayedNumber);
    // console.log(selectedNumber);
}

numberButtons[0].addEventListener("click", e => updateDisplay(e,7));
```
while `updateDisplay()` is a robust function, I don't want to write a whole line of code for each event listener for each button.

Instead of reorganising the HTML, I can get the integer corresponding to each button like this 
```js
Number(numberButtons[4].textContent) // 5
```
And pass that value to `updateDisplay()` when any node in `numberButtons` is selected.

The number buttons now update the display and the value of `selectedNumber`. Because the number buttons and option butters will update the display in different ways, it makes sense to rename updateDisplay to `updateDisplayNumber`, we will have to define another function `updateDisplayOperation` to be called when pressing one of the option buttons.

The code
```js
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
```
Essentially provides all the functionality we need for the number buttons. It will be the option buttons that contain the funtionality to write to `storedNumber` and call the operator functions.

## Step 6
Now we need to introduce the functionality of the option buttons. I've branched off because I might need to adjust the HTML a little. Let's consider how the buttons differ.

### Operator buttons
$+,-,\times,\div$ should all do basically the same thing. Once pressed, the value of `selectedNumber` is assigned to `storedNumber` (the element `storedNumberBox` should update whenever this occurs), the value of `selectedOperator` is assigned to one of the operator functions associated to the button, and we can either clear the display or write something (schematically represent by) [storedNumber selectedOperator ...] (TBD).

That is, assuming we are only doing one operation. Consider doing two:
- 1. user types -> displayNumber and selectedNumber update
- 2. user selects operator -> storedNumber updates, selectedOperator updates, selectedNumber is reset, display unchanged
- 3. user types -> display resets, displayNumber and selectedNumber update
- 4. user selects another operator -> storedNumber needs to update according to the stored and selected numbers and operator, then update selectedOperator and reset selectedNumber, display the result of stored number
- 5. user types -> display resets, displayNumber and selectedNumber update
- 6. repeat

Step 4 should be the generic behaviour of an operator button. If storedNumber is undefined when an operator is clicked, storedNumber is assigned to selectedNumber. If storedNumber *is* defined, it updates to operate(storedNumber, selectedNumber, selectedOperator). 

we can check this with 
```js
if (storedNumber) {} //  storedNumber == false if undefined
```
### Equals button
When we hit $=$, we want the displayed result to be in correspondence with the value determined by 
```js
operate(storedNumber, selectedNumber, selectedOperator)
```
The user may wish to continue operating on a number (ANS on a typical calculator) after they've hit $=$, so not only should `displayedNumber` be in correspondence with the above, so should `storedNumber`. That way the user can continue to operate provided the operator buttons work as defined above. 

The behaviour of this button is then identical to the operator buttons. 

I'll begin by simply adding functionality to the $+$ button, `optionButtons[4]`, and see if I can generalise the process.

### Clear button
For the sake of debugging easily, let me quickly implement the clear button. The functionality should be simple, reset all global variables and the display box's text content.

### 6.1 First implementation, process and issues
I have assigned to each operator button an event listener that calls the relevant operator function. This is how it works right now for the $+$ button:
- 1. The button is clicked, calling `updateDisplayOperation( ... ,add)`
- 2. selectedNumber (the number on display) is combined with storedNumber and selectedOperator (if defined) and storedNumber is assigned accordingly
- 3. selectedOperator is then assigned to `add()`
- 4. selectedNumber is reset to `undefined`
- 5. displayNumber is reset to `""`

There is an issue here, if one attempts to click another operator button without typing a new number in, step 2 in the above breaks it. There are two cases:
- storedNumber undefined (you use an operator before typing any number)
- if storedNumber is defined, double clicking calls `operate(storedNumber, undefined, add)`, which returns `NaN`. 

I can fix this by making updateDisplayOperation conditional on `selectedNumber` being defined, temporarily logging a message to console that says "please enter a number".

### 6.2 Introduce equals button
First I'll just define another callback to be associated with the equals button. I have a gut feeling I can refactor everything to have all operator buttons and the equals button under one set of objects that will help clean up the code, but I have to find their connection first.

Lets revisit the algorithm we sketched above for the operator buttons above:
- 0. Initial: selectedNumber is always volatile, only exists when displayedNumber != ""
- 1. Type a number, it gets stored in selectedNumber 
- 2. Select an operator or equals.
- 3. If a number is stored, there must also be an operator stored, in that case do
     operate(storedNumber, selectedNumber, selectedOperator) and assign this to stored.
- 4. If no number is stored, assign to stored selectedNumber. 
- 5. **If an operator was selected**, assign it to selectedOperator and reset selectedNumber, the user can then type a new number to be operated on with their selected operator and storedNumber.
- 6. **Else, if equals was selected**, display the storedNumber and reset selectedOperator and selectedNumber, the user can then pick an operator to apply to the storedNumber.

When we hit the operator sign, any stored operation is carried out and logged below the input box. When we hit the equals sign, any stored operation is carried out and logged below the input box. The difference is that, if we consider the equals sign to be an operator, the "stored operation" to be carried out when we next select an operation is simple to leave storedNumber unchanged.

Here's my fix, enter the trivial function, implemented alongside our operator functions like so:
```js
function trivial(x) {
    return x;
}

function operate(x,y,operator) {
    if (operator != trivial) {
        return operator(x,y);
    }
    else {
        return x;
    }
}
```
Then when someone clicks an operator button, or equals, call this
```js 
function updateDisplayOperation(event, operator) {
    if (selectedNumber != undefined) {
        if (storedNumber) {
            storedNumber = operate(storedNumber, selectedNumber, selectedOperator);
        } else {
            storedNumber = selectedNumber;
        }
        selectedNumber = undefined;
        displayedNumber = "";
    } 
    selectedOperator = operator;
    displayedNumberBox.textContent = "[INPUT]";
    storedNumberBox.textContent = storedNumber;
}
```
And it works as it should.
