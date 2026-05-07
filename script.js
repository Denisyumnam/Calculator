const display = document.getElementById('display');


function appendToDisplay(input) {
    display.value += input;
}

function clearDisplay() {
    display.value = '';
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function squareRoot() {
    try {
        const result = eval(display.value);
        if (typeof result !== 'number' || isNaN(result) || result < 0) {
            display.value = 'ERROR';
        } else {
            display.value = Math.sqrt(result);
        }
    } catch (error) {
        display.value = 'ERROR';
    }
}

function calculate() {
    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = 'ERROR';
    }
}
