const display = document.getElementById("display");
const buttons = document.querySelectorAll(".buttons button");

function calculate() {
    if (display.value === "") return;

    try {
        const result = eval(display.value);
        display.value = Number.isFinite(result) ? result : "Error";
    } catch {
        display.value = "Error";
    }
}

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.dataset.value;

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
    });
});