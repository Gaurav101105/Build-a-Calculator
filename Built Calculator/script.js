let display = document.getElementById('display');

function appendToDisplay(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = '';
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        // Replace × and ÷ for eval
        let expression = display.value.replace(/×/g, '*').replace(/÷/g, '/');
        display.value = eval(expression);
    } catch (error) {
        display.value = 'Error';
        setTimeout(clearDisplay, 1200);
    }
}

function factorial() {
    try {
        let num = eval(display.value);
        if (num < 0) throw Error();
        let result = 1;
        for (let i = 2; i <= num; i++) result *= i;
        display.value = result;
    } catch {
        display.value = 'Error';
        setTimeout(clearDisplay, 1200);
    }
}

function square() {
    try {
        display.value = Math.pow(eval(display.value), 2);
    } catch {
        display.value = 'Error';
        setTimeout(clearDisplay, 1200);
    }
}

function reciprocal() {
    try {
        display.value = 1 / eval(display.value);
    } catch {
        display.value = 'Error';
        setTimeout(clearDisplay, 1200);
    }
}

function toggleSign() {
    try {
        display.value = eval(display.value) * -1;
    } catch {
        display.value = 'Error';
        setTimeout(clearDisplay, 1200);
    }
}

// Keyboard support
document.addEventListener('keydown', (event) => {
    const key = event.key;
    if ((key >= '0' && key <= '9') || key === '+' || key === '-' || key === '*' || key === '/' || key === '.' || key === '(' || key === ')') {
        appendToDisplay(key);
    } else if (key === 'Enter') {
        event.preventDefault();
        calculate();
    } else if (key === 'Backspace') {
        deleteLast();
    } else if (key === 'Escape') {
        clearDisplay();
    }
});