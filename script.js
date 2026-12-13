window.onload = function () {
    let a = ''; let b = ''; let expressionResult = ''; let selectedOperation = null;
    const outputElement = document.getElementById("result");
    const digitButtons = document.querySelectorAll('[id^="btn_digit_"]');

    function updateDisplay(value) { outputElement.innerHTML = value; }
    function getCurrentNumber() { return selectedOperation ? b : a; }
    function setCurrentNumber(value) {
        if (selectedOperation) { b = value.toString(); updateDisplay(b); }
        else { a = value.toString(); updateDisplay(a); }
    }

    function factorial(n) {
        if (n < 0) return "Ошибка";
        if (n === 0 || n === 1) return 1;
        let result = 1;
        for (let i = 2; i <= n; i++) { result *= i; if (result === Infinity) return "Ошибка"; }
        return result;
    }

    function onDigitButtonClicked(digit) {
        if (!selectedOperation) {
            if ((digit !== '.') || (digit === '.' && !a.includes('.'))) { a += digit; }
            updateDisplay(a);
        } else {
            if ((digit !== '.') || (digit === '.' && !b.includes('.'))) { b += digit; updateDisplay(b); }
        }
    }

    digitButtons.forEach(button => {
        button.onclick = function () { onDigitButtonClicked(button.innerHTML); };
    });

    function setOperation(op) {
        if (a === '') return;
        if (b !== '') { calculateResult(); }
        selectedOperation = op;
    }

    document.getElementById("btn_op_mult").onclick = () => setOperation('x');
    document.getElementById("btn_op_plus").onclick = () => setOperation('+');
    document.getElementById("btn_op_minus").onclick = () => setOperation('-');
    document.getElementById("btn_op_div").onclick = () => setOperation('/');

    function calculateResult() {
        if (a === '' || b === '' || !selectedOperation) return;
        switch (selectedOperation) {
            case 'x': expressionResult = (+a) * (+b); break;
            case '+': expressionResult = (+a) + (+b); break;
            case '-': expressionResult = (+a) - (+b); break;
            case '/': expressionResult = (+b) === 0 ? "Ошибка" : (+a) / (+b); break;
        }
        a = expressionResult.toString(); b = ''; selectedOperation = null; updateDisplay(a);
    }

    document.getElementById("btn_op_equal").onclick = calculateResult;
    document.getElementById("btn_op_clear").onclick = function () {
        a = ''; b = ''; selectedOperation = null; expressionResult = ''; updateDisplay(0);
    };

    document.getElementById("btn_op_sign").onclick = function () {
        let current = getCurrentNumber();
        if (current !== '' && current !== '0') { setCurrentNumber(parseFloat(current) * -1); }
    };

    document.getElementById("btn_op_percent").onclick = function () {
        let current = getCurrentNumber();
        if (current !== '') { setCurrentNumber(parseFloat(current) / 100); }
    };

    document.getElementById("btn_op_backspace").onclick = function () {
        let current = getCurrentNumber();
        if (current !== '') {
            let newValue = current.slice(0, -1);
            if (newValue === '' || newValue === '-') newValue = '0';
            setCurrentNumber(newValue);
        }
    };

    document.getElementById("btn_bg_color").onclick = function () {
        const colors = ['#f0f0f0', '#ffe4e1', '#e0ffff', '#98fb98', '#ffdab9', '#d8bfd8'];
        document.body.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    };

    document.getElementById("btn_op_sqrt").onclick = function () {
        let current = getCurrentNumber();
        if (current !== '') {
            let num = parseFloat(current);
            if (num < 0) { updateDisplay("Ошибка"); }
            else { setCurrentNumber(Math.sqrt(num)); }
        }
    };

    document.getElementById("btn_op_square").onclick = function () {
        let current = getCurrentNumber();
        if (current !== '') { setCurrentNumber(parseFloat(current) * parseFloat(current)); }
    };

    document.getElementById("btn_op_fact").onclick = function () {
        let current = getCurrentNumber();
        if (current !== '') { setCurrentNumber(factorial(parseInt(current))); }
    };

    document.getElementById("btn_out_color").onclick = function () {
        const colors = ['#494949', '#1e3c72', '#8b0000', '#006400', '#4b0082'];
        outputElement.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    };
};
