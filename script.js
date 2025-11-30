const display = document.getElementById("display");

function appendToDisplay(input) {
    display.value += input;
}

function remove() {
    display.value = display.value.slice(0, -1);
}

function clearDisplay() {
    display.value = "";
}

function calculate() {
    try {
        // Replace % with /100 for calculation
        let expression = display.value.replace(/%/g, "/100");
        display.value = eval(expression);
    }
    catch (error) {
        display.value = "Error";
    }
}
