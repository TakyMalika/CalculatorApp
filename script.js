const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');

let currentInput = '0';
let previousValue = null;
let operator = null;
let waitingForNewValue = false;

function updateDisplay() {
  display.textContent = currentInput;
}

function clearCalculator() {
  currentInput = '0';
  previousValue = null;
  operator = null;
  waitingForNewValue = false;
  updateDisplay();
}

function appendNumber(value) {
  if (waitingForNewValue) {
    currentInput = value;
    waitingForNewValue = false;
  } else {
    currentInput = currentInput === '0' ? value : currentInput + value;
  }
  updateDisplay();
}

function appendDecimal() {
  if (waitingForNewValue) {
    currentInput = '0.';
    waitingForNewValue = false;
  } else if (!currentInput.includes('.')) {
    currentInput += '.';
  }
  updateDisplay();
}

function setOperator(nextOperator) {
  const inputValue = parseFloat(currentInput);

  if (operator && waitingForNewValue) {
    operator = nextOperator;
    return;
  }

  if (previousValue === null) {
    previousValue = inputValue;
  } else if (operator) {
    previousValue = calculate(previousValue, inputValue, operator);
    currentInput = String(previousValue);
    updateDisplay();
  }

  operator = nextOperator;
  waitingForNewValue = true;
}

function calculate(a, b, op) {
  switch (op) {
    case '+':
      return a + b;
    case '-':
      return a - b;
    case '*':
      return a * b;
    case '/':
      return b === 0 ? 'Error' : a / b;
    default:
      return b;
  }
}

function evaluate() {
  if (!operator || previousValue === null) return;

  const inputValue = parseFloat(currentInput);
  const result = calculate(previousValue, inputValue, operator);

  currentInput = String(result);
  previousValue = null;
  operator = null;
  waitingForNewValue = true;
  updateDisplay();
}

function handleButtonClick(button) {
  const value = button.dataset.value;
  const action = button.dataset.action;

  if (value !== undefined) {
    if (value === '.') {
      appendDecimal();
    } else {
      appendNumber(value);
    }
    return;
  }

  switch (action) {
    case 'clear':
      clearCalculator();
      break;
    case 'equals':
      evaluate();
      break;
  }
}

buttons.forEach((button) => {
  button.addEventListener('click', () => {
    if (button.classList.contains('operator')) {
      setOperator(button.dataset.value);
    } else {
      handleButtonClick(button);
    }
  });
});

updateDisplay();
