const expressionDisplay = document.getElementById("expression");
const resultDisplay = document.getElementById("result");
const keys = document.querySelector(".keypad");

let expression = "";
let justCalculated = false;

const operators = ["+", "−", "×", "÷"];

function render() {
  expressionDisplay.textContent = expression || "0";
  const preview = calculate(expression);
  resultDisplay.textContent = preview === null ? (expression ? "" : "0") : formatNumber(preview);
}

function formatNumber(number) {
  if (!Number.isFinite(number)) return "Error";
  return Number.parseFloat(number.toPrecision(10)).toString();
}

function calculate(input) {
  if (!input) return 0;
  let normalized = input.replaceAll("×", "*").replaceAll("÷", "/").replaceAll("−", "-");
  normalized = normalized.replace(/(\d+(?:\.\d+)?)%/g, "($1/100)");
  if (!/^[\d+\-*/().\s]+$/.test(normalized)) return null;
  if (/[+\-*/.]$/.test(normalized)) return null;
  try {
    const value = Function('"use strict"; return (' + normalized + ')')();
    return Number.isFinite(value) ? value : null;
  } catch {
    return null;
  }
}

function appendValue(value) {
  if (justCalculated && !operators.includes(value) && value !== "%") expression = "";
  justCalculated = false;

  const last = expression.slice(-1);
  if (operators.includes(value)) {
    if (!expression && value !== "−") return;
    if (operators.includes(last)) expression = expression.slice(0, -1);
    expression += value;
  } else if (value === ".") {
    const currentNumber = expression.split(/[+\−×÷]/).pop();
    if (currentNumber.includes(".")) return;
    expression += currentNumber === "" ? "0." : ".";
  } else if (value === "%") {
    if (/\d$/.test(expression)) expression += "%";
  } else {
    expression += value;
  }
  render();
}

function clearAll() {
  expression = "";
  justCalculated = false;
  render();
}

function deleteLast() {
  expression = expression.slice(0, -1);
  justCalculated = false;
  render();
}

function toggleSign() {
  if (!expression) {
    expression = "−";
  } else {
    const match = expression.match(/(\d*\.?\d+)%?$/);
    if (!match) return;
    const start = match.index;
    const number = match[0];
    const before = expression.slice(0, start);
    expression = before.endsWith("−") && (before.length === 1 || operators.includes(before.slice(-2, -1)))
      ? before.slice(0, -1) + number
      : before + "−" + number;
  }
  justCalculated = false;
  render();
}

function showAnswer() {
  const answer = calculate(expression);
  if (answer === null) return;
  expression = formatNumber(answer);
  justCalculated = true;
  render();
  expressionDisplay.textContent = expression + " =";
}

keys.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  const { action, value } = button.dataset;
  if (action === "clear") clearAll();
  else if (action === "delete") deleteLast();
  else if (action === "sign") toggleSign();
  else if (action === "equals") showAnswer();
  else if (value) appendValue(value);
});

document.addEventListener("keydown", (event) => {
  const key = event.key;
  if (/^\d$/.test(key)) appendValue(key);
  else if (key === ".") appendValue(".");
  else if (key === "+") appendValue("+");
  else if (key === "-") appendValue("−");
  else if (key === "*") appendValue("×");
  else if (key === "/") { event.preventDefault(); appendValue("÷"); }
  else if (key === "%") appendValue("%");
  else if (key === "Enter" || key === "=") { event.preventDefault(); showAnswer(); }
  else if (key === "Backspace") deleteLast();
  else if (key === "Escape" || key === "Delete") clearAll();
});

render();
