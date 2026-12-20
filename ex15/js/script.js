const expressionDisplay = document.getElementById("phep-tinh");
const resultDisplay = document.getElementById("ket-qua");
const keyboard = document.getElementById("ban-phim");

let expression = "";
let hasCalculated = false;

function tokenize(source) {
  const tokens = [];
  let position = 0;

  while (position < source.length) {
    const character = source[position];

    if (/\s/.test(character)) {
      position += 1;
      continue;
    }

    if (/[0-9.]/.test(character)) {
      const match = source.slice(position).match(/^(?:\d+(?:\.\d*)?|\.\d+)/);
      if (!match) {
        throw new Error("Số không hợp lệ");
      }
      tokens.push({ type: "number", value: Number(match[0]) });
      position += match[0].length;
      continue;
    }

    if ("+-*/%()".includes(character)) {
      tokens.push({ type: character, value: character });
      position += 1;
      continue;
    }

    throw new Error("Ký tự không hợp lệ");
  }

  return tokens;
}

function evaluateExpression(source) {
  const tokens = tokenize(source);
  let index = 0;

  function parsePrimary() {
    const token = tokens[index];

    if (token && token.type === "number") {
      index += 1;
      return token.value;
    }

    if (token && token.type === "(") {
      index += 1;
      const value = parseAddition();
      if (!tokens[index] || tokens[index].type !== ")") {
        throw new Error("Thiếu dấu ngoặc");
      }
      index += 1;
      return value;
    }

    throw new Error("Biểu thức không hợp lệ");
  }

  function parseUnary() {
    if (tokens[index] && tokens[index].type === "-") {
      index += 1;
      return -parseUnary();
    }
    if (tokens[index] && tokens[index].type === "+") {
      index += 1;
      return parseUnary();
    }
    return parsePrimary();
  }

  function parseMultiplication() {
    let value = parseUnary();

    while (tokens[index] && ["*", "/", "%"].includes(tokens[index].type)) {
      const operator = tokens[index].type;
      index += 1;
      const right = parseUnary();

      if (operator === "*") value *= right;
      if (operator === "/") {
        if (right === 0) throw new Error("Không thể chia cho 0");
        value /= right;
      }
      if (operator === "%") {
        if (right === 0) throw new Error("Không thể chia cho 0");
        value %= right;
      }
    }

    return value;
  }

  function parseAddition() {
    let value = parseMultiplication();

    while (tokens[index] && ["+", "-"].includes(tokens[index].type)) {
      const operator = tokens[index].type;
      index += 1;
      const right = parseMultiplication();
      value = operator === "+" ? value + right : value - right;
    }

    return value;
  }

  if (tokens.length === 0) {
    throw new Error("Chưa nhập biểu thức");
  }

  const result = parseAddition();
  if (index !== tokens.length) {
    throw new Error("Biểu thức không hợp lệ");
  }
  if (!Number.isFinite(result)) {
    throw new Error("Kết quả không hợp lệ");
  }

  return result;
}

function formatResult(value) {
  return Number.isInteger(value)
    ? String(value)
    : String(Number(value.toFixed(10)));
}

function updateDisplay() {
  expressionDisplay.textContent = expression || "0";
  resultDisplay.textContent = hasCalculated ? resultDisplay.textContent : "0";
}

function appendValue(value) {
  const normalized = value.replace("×", "*").replace("÷", "/");

  if (hasCalculated) {
    if (
      resultDisplay.textContent !== "Lỗi" &&
      "+-*/%".includes(normalized)
    ) {
      expression = resultDisplay.textContent;
    } else {
      expression = "";
    }
    hasCalculated = false;
  }

  if (normalized === ".") {
    const currentNumber = expression.match(/(?:^|[+\-*/%(])(\d*\.?\d*)$/)?.[1] || "";
    if (currentNumber.includes(".")) return;
    if (!currentNumber) expression += "0";
  }

  expression += normalized;
  resultDisplay.textContent = "0";
  updateDisplay();
}

function clearCalculator() {
  expression = "";
  hasCalculated = false;
  resultDisplay.textContent = "0";
  updateDisplay();
}

function calculate() {
  if (!expression) return;

  try {
    const displayExpression = expression.replace(/\*/g, "×").replace(/\//g, "÷");
    const result = formatResult(evaluateExpression(expression));
    expressionDisplay.textContent = displayExpression;
    resultDisplay.textContent = result;
    hasCalculated = true;
  } catch {
    resultDisplay.textContent = "Lỗi";
    hasCalculated = true;
  }
}

keyboard.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  if (button.dataset.action === "clear") {
    clearCalculator();
  } else if (button.dataset.action === "calculate") {
    calculate();
  } else {
    appendValue(button.dataset.value);
  }
});

document.addEventListener("keydown", (event) => {
  const key = event.key;

  if (/^[0-9.+\-*/%()]$/.test(key)) {
    event.preventDefault();
    appendValue(key);
  } else if (key === "Enter" || key === "=") {
    event.preventDefault();
    calculate();
  } else if (key === "Escape" || key === "Delete") {
    event.preventDefault();
    clearCalculator();
  } else if (key === "Backspace") {
    event.preventDefault();
    expression = expression.slice(0, -1);
    hasCalculated = false;
    resultDisplay.textContent = "0";
    updateDisplay();
  }
});
