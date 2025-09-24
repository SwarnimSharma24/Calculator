//get refrence from display and button-grid
const display = document.getElementById("display");
const buttonGrid = document.getElementById("button-grid");

//state variable to manage the calc logic
let currenInput = "";
let operator = null;
let firstOperand = null;
let waitingForSecondOperand = false;

//fucntion to update teh display
function updateDisplay() {
  display.textContent = currenInput || "0";
}

//function to handle number input
function inputNumber(number) {
  if (waitingForSecondOperand) {
    currenInput = number;
    waitingForSecondOperand = false;
  } else {
    currenInput = currenInput === "0" ? number : currenInput + number;
  }
  updateDisplay();
}

//function to handle decimal point input
function inputDecimal(dot) {
  if (waitingForSecondOperand) {
    currenInput = "0.";
    waitingForSecondOperand = false;
    updateDisplay();
    return;
  }

  if (!currenInput.includes(dot)) {
    currenInput += dot;
  }
  updateDisplay();
}

//fucntion to handle operator
function handleOperator(nextOperator) {
  const inputValue = parseFloat(currenInput);

  //if an operator has already been enetered,update it
  if (operator && waitingForSecondOperand) {
    operator = nextOperator;
    return;
  }

  //Store the first operand and the operator
  if (firstOperand === null) {
    firstOperand = inputValue;
  } else if (operator) {
    const result = performCalculation();
    currenInput = String(result);
    firstOperand = result;
  }

  waitingForSecondOperand = true;
  operator = nextOperator;
  updateDisplay();
}

//function to perform the calculation
function performCalculation() {
  const secondOperand = parseFloat(currenInput);

  if (operator === "+") {
    return firstOperand + secondOperand;
  } else if (operator === "-") {
    return firstOperand - secondOperand;
  } else if (operator === "*") {
    return firstOperand * secondOperand;
  } else if (operator === "/") {
    if (secondOperand === 0) {
      return "Error";
    }
    return firstOperand / secondOperand;
  }
  return secondOperand;
}

//function to reset the calculator
function resetCalculator() {
  currenInput = "";
  operator = null;
  firstOperand = null;
  waitingForSecondOperand = false;
  updateDisplay();
}

// event listener using event delegation on the button grid
buttonGrid.addEventListener("click", (event) => {
  const target = event.target;

  //chec if the clicked element is a  button
  if (!target.classList.contains("calc-button")) {
    return;
  }

  const buttonText = target.textContent;

  if (target.classList.contains("operator")) {
    handleOperator(buttonText);
  } else if (target.classList.contains("equals")) {
    const result = performCalculation();
    currenInput = String(result);
    firstOperand = null;
    operator = null;
    waitingForSecondOperand = false;
    updateDisplay();
  } else if (target.classList.contains("clear")) {
    resetCalculator();
  } else if (target.textContent === ".") {
    inputDecimal(buttonText);
  } else {
    inputNumber(buttonText);
  }
});

//initial display update
updateDisplay();
