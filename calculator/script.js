const display = document.getElementById("display");

// Append numbers/operators
function appendValue(value) {
    display.value += value;
}

// Clear display
function clearDisplay() {
    display.value = "";
}

// Delete last character
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Calculate result
function calculate() {

    try {

        if (display.value === "") return;

        display.value = eval(display.value);

    } catch (error) {

        display.value = "Error";

        setTimeout(() => {
            display.value = "";
        }, 1000);

    }

}

// Keyboard Support
document.addEventListener("keydown", function(event) {

    const key = event.key;

    // Numbers
    if (!isNaN(key)) {
        appendValue(key);
    }

    // Operators
    if (["+", "-", "*", "/", "%", "."].includes(key)) {
        appendValue(key);
    }

    // Enter
    if (key === "Enter") {
        event.preventDefault();
        calculate();
    }

    // Backspace
    if (key === "Backspace") {
        deleteLast();
    }

    // Escape
    if (key === "Escape") {
        clearDisplay();
    }

});