const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.innerText;

    if (button.classList.contains("clear")) {
      display.value = "";
      return;
    }

    if (value === "⌫") {
      display.value = display.value.slice(0, -1);
      return;
    }

    if (button.classList.contains("equal")) {
      calculate();
      return;
    }
  });
});

function handleInput(value, action) {
  switch (action || value) {
    case "π":
      display.value += Math.PI.toFixed(4);
      break;
    case "e":
      display.value += Math.E.toFixed(4);
      break;
    case "n!":
      display.value = factorial(parseFloat(display.value));
      break;
    case "1/x":
      display.value = 1 / parseFloat(display.value);
      break;
    case "|x|":
      display.value = Math.abs(parseFloat(display.value));
      break;
    case "pow10":
      display.value = Math.pow(10, parseFloat(display.value));
      break;
    case "exp":
      display.value = Math.exp(parseFloat(display.value));
      break;
    case "√":
      display.value = Math.sqrt(parseFloat(display.value));
      break;
    case "square":
      display.value = Math.pow(parseFloat(display.value), 2);
      break;
    case "log":
      display.value = Math.log10(parseFloat(display.value));
      break;
    case "ln":
      display.value = Math.log(parseFloat(display.value));
      break;
    case "x y":
      display.value += "**";
      break;
    case "+/-":
      if (display.value) {
        if (display.value.startsWith("-")) {
          display.value = display.value.slice(1);
        } else {
          display.value = "-" + display.value;
        }
      }
      break;
    default:
      display.value += value;
  }
}

function calculate() {
  try {
    let expression = display.value;

    display.value = new Function("return " + expression)();
  } catch (e) {
    display.value = "Error";
    setTimeout(() => (display.value = ""), 1500);
  }
}

const factorial = (num) => {
  if (num < 0) return "Error";
  if (num === 0 || num === 1) return 1;
  else {
    return num * factorial(num - 1);
  }
};
