const resultEl = document.getElementById("result");
const historyEl = document.getElementById("history");
const keys = document.getElementById("keys");

let current = "0";
let previous = null;
let operator = null;
let justEvaluated = false;

const symbols = { "+": "+", "-": "−", "*": "×", "/": "÷" };

function updateDisplay() {
  resultEl.textContent = current;
  historyEl.textContent = previous !== null && operator ? `${previous} ${symbols[operator]}` : "";
}

function inputNumber(value) {
  if (justEvaluated) {
    current = "0";
    justEvaluated = false;
  }
  if (value === "." && current.includes(".")) return;
  current = current === "0" && value !== "." ? value : current + value;
}

function calculate(a, b, op) {
  const x = parseFloat(a);
  const y = parseFloat(b);
  switch (op) {
    case "+": return x + y;
    case "-": return x - y;
    case "*": return x * y;
    case "/": return y === 0 ? "Error" : x / y;
    default: return y;
  }
}

function format(value) {
  if (value === "Error") return value;
  return String(parseFloat(Number(value).toFixed(10)));
}

function chooseOperator(op) {
  if (current === "Error") return;
  if (previous !== null && operator && !justEvaluated) {
    current = format(calculate(previous, current, operator));
  }
  previous = current;
  operator = op;
  current = "0";
  justEvaluated = false;
}

function equals() {
  if (previous === null || !operator) return;
  historyEl.textContent = `${previous} ${symbols[operator]} ${current} =`;
  current = format(calculate(previous, current, operator));
  previous = null;
  operator = null;
  justEvaluated = true;
  resultEl.textContent = current;
}

function clearAll() {
  current = "0";
  previous = null;
  operator = null;
  justEvaluated = false;
}

function deleteLast() {
  if (justEvaluated || current === "Error") {
    current = "0";
    return;
  }
  current = current.length > 1 ? current.slice(0, -1) : "0";
}

function percent() {
  current = format(parseFloat(current) / 100);
}

keys.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  const { num, op, action } = btn.dataset;
  if (num !== undefined) inputNumber(num);
  else if (op) chooseOperator(op);
  else if (action === "clear") clearAll();
  else if (action === "delete") deleteLast();
  else if (action === "percent") percent();
  else if (action === "equals") return equals();
  updateDisplay();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Enter") e.preventDefault();
  if (/^[0-9.]$/.test(e.key)) inputNumber(e.key);
  else if (["+", "-", "*", "/"].includes(e.key)) chooseOperator(e.key);
  else if (e.key === "Enter" || e.key === "=") return equals();
  else if (e.key === "Backspace") deleteLast();
  else if (e.key === "Escape") clearAll();
  else return;
  updateDisplay();
});

updateDisplay();
