const display = document.getElementById("display");
const buttons = document.querySelectorAll(".buttons button");


function handleInput(value) {
    if (display.value === "Error") {
        display.value = "";
    }

    if (value === "=") {
        calculate();
    } else if (value === "C") {
        display.value = "";
    } else if (value === "DEL") {
        display.value = display.value.slice(0, -1);
    } else {
        display.value += value;
    }
}

buttons.forEach(button => {
    button.addEventListener("click", () => {
        handleInput(button.dataset.value);
    });
});

document.addEventListener("keydown", (event) => {
    const key = event.key;

    if ("0123456789.+-*/".includes(key)) {
        handleInput(key);
    } else if (key === "Enter" || key === "=") {
        event.preventDefault();
        handleInput("=");
    } else if (key === "Backspace") {
        handleInput("DEL");
    } else if (key === "Escape" || key.toLowerCase() === "c") {
        handleInput("C");
    }
});


function maths(a,operator,b) {
    switch (operator) {
        case '+':
            return a + b;
        case '-':
            return a - b;
        case '*':
            return a * b;
        case '/':
            return a / b;
        default:
            return NaN;
    }
};


function tokenize(expr) {
    const tokens = [];
    let current = "";

    for (let i = 0; i < expr.length; i++) {
        const ch = expr[i];
        const isOperator = "+-*/".includes(ch);
        const isSign = ch === "-" && (i === 0 || "+-*/".includes(expr[i - 1]));

        if (isOperator && !isSign) {
            if (current === "") return null;
            tokens.push(Number(current), ch);
            current = "";
        } else {
            current += ch;
        }
    }

    if (current === "") return null;
    tokens.push(Number(current));
    return tokens;
}

function evaluate(tokens) {
    // pass 1: handle * and /
    const stack = [tokens[0]];
    for (let i = 1; i < tokens.length; i += 2) {
        const operator = tokens[i];
        const number = tokens[i + 1];

        if (operator === "*" || operator === "/") {
            stack.push(maths(stack.pop(), operator, number));
        } else {
            stack.push(operator, number);
        }
    }

    // pass 2: handle + and -
    let result = stack[0];
    for (let i = 1; i < stack.length; i += 2) {
        result = maths(result, stack[i], stack[i + 1]);
    }
    return result;
}

function calculate() {
    if (display.value === "") return;

    const tokens = tokenize(display.value);
    if (!tokens) {
        display.value = "Error";
        return;
    }

    const result = evaluate(tokens);
    display.value = Number.isFinite(result)
        ? parseFloat(result.toFixed(10))
        : "Error";
}




