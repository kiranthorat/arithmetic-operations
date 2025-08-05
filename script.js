function performOperation(operation) {
    const firstNumberInput = document.getElementById('firstNumber');
    const secondNumberInput = document.getElementById('secondNumber');
    const resultValue = document.getElementById('resultValue');

    const firstNumber = firstNumberInput.value;
    const secondNumber = secondNumberInput.value;

    if (firstNumber === "" || secondNumber === "") {
        alert("Please enter both First Number and Second Number.");
        resultValue.textContent = "";
        return;
    }

    const num1 = parseFloat(firstNumber);
    const num2 = parseFloat(secondNumber);
    let result;

    switch (operation) {
        case 'add':
            result = num1 + num2;
            break;
        case 'subtract':
            result = num1 - num2;
            break;
        case 'multiply':
            result = num1 * num2;
            break;
        case 'divide':
            if (num2 === 0) {
                alert("Cannot divide by zero.");
                resultValue.textContent = "";
                return;
            }
            result = num1 / num2;
            break;
        default:
            result = "Invalid operation";
    }

    resultValue.textContent = result;
}
