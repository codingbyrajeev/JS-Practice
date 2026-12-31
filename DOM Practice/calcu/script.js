const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");
const operators = ["+", "-", "*", "/"];

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const value = btn.dataset.value;
    const action = btn.dataset.action;

    if (action === "clear") {
      display.value = "";
    } else if (action === "delete") {
      display.value = display.value.slice(0, -1);
    } else if (action === "calculate") {
      calculateResult();
    } else if (value) {
      handleInput(value);
    }
  });
});

function handleInput(value) {
  // Reset display if previous output was "Error"
  if (display.value === "Error") {
    display.value = "";
  }

  const lastChar = display.value.slice(-1);

  // Prevent starting with an operator (except minus)
  if (display.value === "" && ["+", "*", "/"].includes(value)) {
    return;
  }

  // Prevent two operators in a row (replace the old operator with the new one)
  if (operators.includes(lastChar) && operators.includes(value)) {
    display.value = display.value.slice(0, -1) + value;
    return;
  }

  // Prevent multiple decimals in the same number
  if (value === ".") {
    const parts = display.value.split(/[\+\-\*\/]/);
    const currentNumber = parts[parts.length - 1];
    if (currentNumber.includes(".")) return;
  }

  display.value += value;
}

function calculateResult() {
  if (!display.value) return;

  try {
    // Safely evaluate basic math expressions without eval()
    const result = new Function("return " + display.value)();

    // Handle division by zero (Infinity or NaN)
    if (!isFinite(result)) {
      display.value = "Error";
    } else {
      // Round long decimals cleanly (e.g., 0.1 + 0.2)
      display.value = Number(result.toFixed(8)).toString();
    }
  } catch (error) {
    display.value = "Error";
  }
}

// Optional: Keyboard support
document.addEventListener("keydown", (e) => {
  if ((e.key >= "0" && e.key <= "9") || e.key === "." || operators.includes(e.key)) {
    handleInput(e.key);
  } else if (e.key === "Enter" || e.key === "=") {
    e.preventDefault();
    calculateResult();
  } else if (e.key === "Backspace") {
    display.value = display.value.slice(0, -1);
  } else if (e.key === "Escape") {
    display.value = "";
  }
});
