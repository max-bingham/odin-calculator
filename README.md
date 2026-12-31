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