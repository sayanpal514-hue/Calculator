document.addEventListener('DOMContentLoaded', () => {
    const display = document.getElementById('display');
    const buttons = document.querySelectorAll('.btn');
    let currentInput = '';

    buttons.forEach(button => {
        button.addEventListener('click', (e) => {
            const value = e.target.getAttribute('data-value');

            if (value === 'C') {
                currentInput = '';
                display.value = '';
            } else if (value === 'DEL') {
                currentInput = currentInput.slice(0, -1);
                display.value = currentInput;
            } else if (value === '=') {
                try {
                    let expression = currentInput.replace(/x/g, '*');
                    expression = expression.replace(/(\d+(\.\d*)?)%/g, '($1/100)');
                    
                    if (expression) {
                        const result = eval(expression); 
                        display.value = result;
                        currentInput = result.toString();
                    }
                } catch {
                    display.value = 'Error';
                    currentInput = '';
                }
            } else {
                currentInput += value === '*' ? 'x' : value;
                display.value = currentInput;
            }
        });
    });
});