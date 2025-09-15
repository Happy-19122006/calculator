class Calculator {
    constructor() {
        this.currentOperand = '0';
        this.previousOperand = '';
        this.operation = undefined;
        this.waitingForOperand = false;
        this.isScientificMode = false;
        
        this.initializeElements();
        this.attachEventListeners();
        this.updateDisplay();
    }
    
    initializeElements() {
        this.previousOperandElement = document.getElementById('previousOperand');
        this.currentOperandElement = document.getElementById('currentOperand');
        this.basicButtons = document.querySelector('.basic-buttons');
        this.scientificButtons = document.querySelector('.scientific-buttons');
        this.basicModeBtn = document.getElementById('basicMode');
        this.scientificModeBtn = document.getElementById('scientificMode');
    }
    
    attachEventListeners() {
        // Mode toggle buttons
        this.basicModeBtn.addEventListener('click', () => this.switchToBasicMode());
        this.scientificModeBtn.addEventListener('click', () => this.switchToScientificMode());
        
        // Button event listeners
        const handleButtonClick = (e) => {
            console.log('Button click detected:', e.target);
            // Check if clicked element or its parent is a button
            let button = e.target;
            while (button && !button.classList.contains('btn')) {
                button = button.parentElement;
            }
            
            if (button && button.classList.contains('btn')) {
                console.log('Button found:', button.textContent, 'Number:', button.dataset.number, 'Action:', button.dataset.action);
                e.preventDefault();
                this.addButtonAnimation(button);
                
                if (button.dataset.number !== undefined) {
                    this.inputNumber(button.dataset.number);
                } else if (button.dataset.action) {
                    this.performAction(button.dataset.action);
                }
            } else {
                console.log('No button found');
            }
        };
        
        // Add both click and touch events for better mobile support
        document.addEventListener('click', handleButtonClick);
        document.addEventListener('touchend', handleButtonClick);
        
        // Keyboard support
        document.addEventListener('keydown', (e) => {
            this.handleKeyboardInput(e);
        });
    }
    
    addButtonAnimation(button) {
        // Only add animation on desktop, skip on mobile for performance
        if (window.innerWidth > 768) {
            button.classList.add('pressed');
            setTimeout(() => {
                button.classList.remove('pressed');
            }, 200);
        }
    }
    
    handleKeyboardInput(e) {
        e.preventDefault();
        
        if (e.key >= '0' && e.key <= '9' || e.key === '.') {
            this.inputNumber(e.key);
        } else if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/') {
            this.performAction(this.getActionFromKey(e.key));
        } else if (e.key === 'Enter' || e.key === '=') {
            this.performAction('equals');
        } else if (e.key === 'Escape' || e.key === 'c' || e.key === 'C') {
            this.performAction('clear');
        } else if (e.key === 'Backspace') {
            this.performAction('delete');
        }
    }
    
    getActionFromKey(key) {
        const keyMap = {
            '+': 'add',
            '-': 'subtract',
            '*': 'multiply',
            '/': 'divide'
        };
        return keyMap[key];
    }
    
    switchToBasicMode() {
        this.isScientificMode = false;
        this.basicModeBtn.classList.add('active');
        this.scientificModeBtn.classList.remove('active');
        this.basicButtons.style.display = 'grid';
        this.scientificButtons.style.display = 'none';
        this.addModeTransition();
    }
    
    switchToScientificMode() {
        this.isScientificMode = true;
        this.scientificModeBtn.classList.add('active');
        this.basicModeBtn.classList.remove('active');
        this.basicButtons.style.display = 'none';
        this.scientificButtons.style.display = 'grid';
        this.addModeTransition();
    }
    
    addModeTransition() {
        // Only add transition on desktop, skip on mobile for performance
        if (window.innerWidth > 768) {
            const calculator = document.querySelector('.calculator');
            calculator.style.opacity = '0.8';
            setTimeout(() => {
                calculator.style.opacity = '1';
            }, 200);
        }
    }
    
    inputNumber(number) {
        console.log('Input number called:', number, 'Current:', this.currentOperand);
        if (this.waitingForOperand) {
            this.currentOperand = number;
            this.waitingForOperand = false;
        } else {
            this.currentOperand = this.currentOperand === '0' ? number : this.currentOperand + number;
        }
        console.log('New current operand:', this.currentOperand);
        this.updateDisplay();
    }
    
    performAction(action) {
        switch (action) {
            case 'clear':
                this.clear();
                break;
            case 'delete':
                this.delete();
                break;
            case 'add':
            case 'subtract':
            case 'multiply':
            case 'divide':
                this.chooseOperation(action);
                break;
            case 'equals':
                this.compute();
                break;
            case 'percentage':
                this.percentage();
                break;
            // Scientific functions
            case 'sin':
                this.scientificFunction('sin');
                break;
            case 'cos':
                this.scientificFunction('cos');
                break;
            case 'tan':
                this.scientificFunction('tan');
                break;
            case 'log':
                this.scientificFunction('log');
                break;
            case 'ln':
                this.scientificFunction('ln');
                break;
            case 'sqrt':
                this.scientificFunction('sqrt');
                break;
            case 'power':
                this.scientificFunction('power');
                break;
            case 'power3':
                this.scientificFunction('power3');
                break;
            case 'powerY':
                this.scientificFunction('powerY');
                break;
            case 'factorial':
                this.scientificFunction('factorial');
                break;
            case 'pi':
                this.inputNumber(Math.PI.toString());
                break;
            case 'e':
                this.inputNumber(Math.E.toString());
                break;
            case 'abs':
                this.scientificFunction('abs');
                break;
            case 'floor':
                this.scientificFunction('floor');
                break;
            case 'ceil':
                this.scientificFunction('ceil');
                break;
        }
    }
    
    clear() {
        this.currentOperand = '0';
        this.previousOperand = '';
        this.operation = undefined;
        this.waitingForOperand = false;
        this.updateDisplay();
    }
    
    delete() {
        if (this.currentOperand.length > 1) {
            this.currentOperand = this.currentOperand.slice(0, -1);
        } else {
            this.currentOperand = '0';
        }
        this.updateDisplay();
    }
    
    chooseOperation(operation) {
        if (this.currentOperand === '') return;
        
        if (this.previousOperand !== '') {
            this.compute();
        }
        
        this.operation = operation;
        this.previousOperand = this.currentOperand;
        this.currentOperand = '';
        this.waitingForOperand = true;
        this.updateDisplay();
    }
    
    compute() {
        let computation;
        const prev = parseFloat(this.previousOperand);
        const current = parseFloat(this.currentOperand);
        
        if (isNaN(prev) || isNaN(current)) return;
        
        switch (this.operation) {
            case 'add':
                computation = prev + current;
                break;
            case 'subtract':
                computation = prev - current;
                break;
            case 'multiply':
                computation = prev * current;
                break;
            case 'divide':
                computation = current !== 0 ? prev / current : 0;
                break;
            case 'powerY':
                computation = Math.pow(prev, current);
                break;
            default:
                return;
        }
        
        this.currentOperand = this.formatNumber(computation);
        this.operation = undefined;
        this.previousOperand = '';
        this.waitingForOperand = true;
        this.updateDisplay();
    }
    
    percentage() {
        const current = parseFloat(this.currentOperand);
        this.currentOperand = this.formatNumber(current / 100);
        this.updateDisplay();
    }
    
    scientificFunction(func) {
        const current = parseFloat(this.currentOperand);
        
        if (isNaN(current)) {
            this.currentOperand = 'Error';
            this.updateDisplay();
            return;
        }
        
        let result;
        
        try {
            switch (func) {
                case 'sin':
                    result = Math.sin(current * Math.PI / 180);
                    // Round to avoid floating point precision issues
                    result = Math.round(result * 1e10) / 1e10;
                    break;
                case 'cos':
                    result = Math.cos(current * Math.PI / 180);
                    // Round to avoid floating point precision issues
                    result = Math.round(result * 1e10) / 1e10;
                    break;
                case 'tan':
                    result = Math.tan(current * Math.PI / 180);
                    // Round to avoid floating point precision issues
                    result = Math.round(result * 1e10) / 1e10;
                    break;
                case 'log':
                    if (current <= 0) {
                        result = NaN;
                    } else {
                        result = Math.log10(current);
                    }
                    break;
                case 'ln':
                    if (current <= 0) {
                        result = NaN;
                    } else {
                        result = Math.log(current);
                    }
                    break;
                case 'sqrt':
                    if (current < 0) {
                        result = NaN;
                    } else {
                        result = Math.sqrt(current);
                    }
                    break;
                case 'power':
                    result = Math.pow(current, 2);
                    break;
                case 'power3':
                    result = Math.pow(current, 3);
                    break;
                case 'powerY':
                    // For x^y, we need to store the current number and wait for the next number
                    if (this.previousOperand === '') {
                        this.previousOperand = this.currentOperand;
                        this.currentOperand = '';
                        this.operation = 'powerY';
                        this.waitingForOperand = true;
                        this.updateDisplay();
                        return;
                    } else {
                        const prev = parseFloat(this.previousOperand);
                        result = Math.pow(prev, current);
                        this.previousOperand = '';
                        this.operation = undefined;
                    }
                    break;
                case 'factorial':
                    if (current < 0 || current > 170 || !Number.isInteger(current)) {
                        result = NaN;
                    } else {
                        result = this.factorial(current);
                    }
                    break;
                case 'abs':
                    result = Math.abs(current);
                    break;
                case 'floor':
                    result = Math.floor(current);
                    break;
                case 'ceil':
                    result = Math.ceil(current);
                    break;
                default:
                    return;
            }
            
            if (isNaN(result) || !isFinite(result)) {
                this.currentOperand = 'Error';
            } else {
                this.currentOperand = this.formatNumber(result);
            }
            this.updateDisplay();
            
        } catch (error) {
            this.currentOperand = 'Error';
            this.updateDisplay();
        }
    }
    
    factorial(n) {
        if (n < 0) return NaN;
        if (n === 0 || n === 1) return 1;
        if (n > 170) return Infinity; // Prevent overflow
        if (!Number.isInteger(n)) return NaN;
        
        let result = 1;
        for (let i = 2; i <= n; i++) {
            result *= i;
        }
        return result;
    }
    
    formatNumber(number) {
        if (isNaN(number)) return 'Error';
        
        // Handle very large or very small numbers
        if (Math.abs(number) > 1e15 || (Math.abs(number) < 1e-10 && number !== 0)) {
            return number.toExponential(6);
        }
        
        // Format regular numbers
        const stringNumber = number.toString();
        if (stringNumber.includes('e')) {
            return stringNumber;
        }
        
        // Limit decimal places
        const rounded = Math.round(number * 1e10) / 1e10;
        return rounded.toString();
    }
    
    updateDisplay() {
        this.currentOperandElement.textContent = this.currentOperand;
        
        if (this.operation != null) {
            const operationSymbols = {
                'add': '+',
                'subtract': '-',
                'multiply': '×',
                'divide': '÷',
                'powerY': '^'
            };
            this.previousOperandElement.textContent = 
                `${this.previousOperand} ${operationSymbols[this.operation]}`;
        } else {
            this.previousOperandElement.textContent = '';
        }
        
        // Simple display update - only on desktop for performance
        if (window.innerWidth > 768) {
            this.currentOperandElement.style.opacity = '0.7';
            setTimeout(() => {
                this.currentOperandElement.style.opacity = '1';
            }, 100);
        }
    }
}

// Initialize calculator when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new Calculator();
});
