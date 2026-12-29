
let current = "0";
let previous = null;
let operator = null;
let reset = false;

const result = document.getElementById("result");
const expression = document.getElementById("expression");

function updateDisplay() {
    result.value = current;

    expression.textContent =
        previous !== null && operator !== null
        ? previous + " " + operator
        : "";
}

function appendNumber(number) {
    if (reset) {
        current = number === "." ? "0." : number;
        reset = false;
    } else if (number === ".") {
        if (!current.includes(".")) {
            current += ".";
        }
    } else {
        current = current === "0"
            ? number
            : current + number;
    }

    updateDisplay();
}

function chooseOperator(op) {
    if (operator !== null && !reset) {
        calculate();
    }

    previous = Number(current);
    operator = op;
    reset = true;

    updateDisplay();
}

function calculate() {
    if (operator === null || previous === null) return;

    let second = Number(current);
    let answer;

    switch (operator) {
        case "+":
            answer = previous + second;
            break;

        case "-":
            answer = previous - second;
            break;

        case "*":
            answer = previous * second;
            break;

        case "/":
            if (second === 0) {
                current = "Error";
                previous = null;
                operator = null;
                reset = true;
                updateDisplay();
                return;
            }
            answer = previous / second;
            break;
    }

    current = String(Number(answer.toPrecision(12)));
    previous = null;
    operator = null;
    reset = true;

    updateDisplay();
}

function clearAll() {
    current = "0";
    previous = null;
    operator = null;
    reset = false;

    updateDisplay();
}

function deleteNumber() {
    if (reset) return;

    current = current.length > 1
        ? current.slice(0, -1)
        : "0";

    updateDisplay();
}

function percentage() {
    current = String(Number(current) / 100);
    updateDisplay();
}

updateDisplay();
