class TemperatureConverter {
    static celsiusToFahrenheit(celsius) {
        return (celsius * 9/5) + 32;
    }
    
    static fahrenheitToCelsius(fahrenheit) {
        return (fahrenheit - 32) * 5/9;
    }
    
    static celsiusToKelvin(celsius) {
        return celsius + 273.15;
    }
    
    static kelvinToCelsius(kelvin) {
        return kelvin - 273.15;
    }
    
    static fahrenheitToKelvin(fahrenheit) {
        return this.celsiusToKelvin(this.fahrenheitToCelsius(fahrenheit));
    }
    
    static kelvinToFahrenheit(kelvin) {
        return this.celsiusToFahrenheit(this.kelvinToCelsius(kelvin));
    }
    
    static convert(temperature, fromUnit, toUnit) {
        if (fromUnit === toUnit) {
            return temperature;
        }
        
        let celsius;
        switch (fromUnit) {
            case 'celsius':
                celsius = temperature;
                break;
            case 'fahrenheit':
                celsius = this.fahrenheitToCelsius(temperature);
                break;
            case 'kelvin':
                celsius = this.kelvinToCelsius(temperature);
                break;
            default:
                throw new Error('Invalid from unit');
        }
        
        switch (toUnit) {
            case 'celsius':
                return celsius;
            case 'fahrenheit':
                return this.celsiusToFahrenheit(celsius);
            case 'kelvin':
                return this.celsiusToKelvin(celsius);
            default:
                throw new Error('Invalid to unit');
        }
    }
    
    static getUnitSymbol(unit) {
        switch (unit) {
            case 'celsius':
                return '°C';
            case 'fahrenheit':
                return '°F';
            case 'kelvin':
                return 'K';
            default:
                return '';
        }
    }
    
    static getConversionDescription(fromUnit, toUnit) {
        return `${fromUnit.charAt(0).toUpperCase() + fromUnit.slice(1)} to ${toUnit.charAt(0).toUpperCase() + toUnit.slice(1)}`;
    }
}

const temperatureInput = document.getElementById('temperature');
const convertBtn = document.getElementById('convertBtn');
const resultSection = document.getElementById('resultSection');
const resultValue = document.getElementById('resultValue');
const resultUnit = document.getElementById('resultUnit');
const conversionInfo = document.getElementById('conversionInfo');
const errorMessage = document.getElementById('errorMessage');
const errorText = document.getElementById('errorText');

convertBtn.addEventListener('click', handleConversion);
temperatureInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleConversion();
    }
});

temperatureInput.addEventListener('input', handleInputValidation);

function handleConversion() {
    resultSection.style.display = 'none';
    errorMessage.style.display = 'none';
    
    const temperature = parseFloat(temperatureInput.value);
    const fromUnit = document.querySelector('input[name="fromUnit"]:checked').value;
    const toUnit = document.querySelector('input[name="toUnit"]:checked').value;
    
    if (isNaN(temperature)) {
        showError('Please enter a valid temperature value.');
        return;
    }
    
    if (fromUnit === 'kelvin' && temperature < 0) {
        showError('Kelvin temperature cannot be negative (absolute zero is 0K).');
        return;
    }
    
    if (fromUnit === 'celsius' && temperature < -273.15) {
        showError('Celsius temperature cannot be below -273.15°C (absolute zero).');
        return;
    }
    
    if (fromUnit === 'fahrenheit' && temperature < -459.67) {
        showError('Fahrenheit temperature cannot be below -459.67°F (absolute zero).');
        return;
    }
    
    try {
        const convertedTemp = TemperatureConverter.convert(temperature, fromUnit, toUnit);
        
        displayResult(convertedTemp, toUnit, fromUnit, toUnit);
        
        convertBtn.classList.add('success');
        setTimeout(() => {
            convertBtn.classList.remove('success');
        }, 2000);
        
    } catch (error) {
        showError('An error occurred during conversion. Please try again.');
        console.error('Conversion error:', error);
    }
}

function handleInputValidation() {
    const value = temperatureInput.value;
    const inputWrapper = temperatureInput.parentElement;
    
    if (value === '') {
        inputWrapper.style.borderColor = 'var(--border-color)';
        inputWrapper.style.boxShadow = 'none';
    } else if (!isNaN(value) && value !== '') {
        inputWrapper.style.borderColor = 'var(--success-color)';
        inputWrapper.style.boxShadow = '0 0 0 4px rgba(81, 207, 102, 0.1)';
    } else {
        inputWrapper.style.borderColor = 'var(--error-color)';
        inputWrapper.style.boxShadow = '0 0 0 4px rgba(255, 107, 107, 0.1)';
    }
}

function displayResult(convertedTemp, toUnit, fromUnit, toUnit) {
    const formattedTemp = Math.round(convertedTemp * 100) / 100;
    
    resultValue.textContent = formattedTemp;
    resultUnit.textContent = TemperatureConverter.getUnitSymbol(toUnit);
    
    conversionInfo.textContent = TemperatureConverter.getConversionDescription(fromUnit, toUnit);
    
    resultSection.style.display = 'block';
    resultSection.style.animation = 'none';
    resultSection.offsetHeight;
    resultSection.style.animation = 'slideIn 0.5s ease';
    
    resultSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function showError(message) {
    errorText.textContent = message;
    errorMessage.style.display = 'flex';
    errorMessage.style.animation = 'none';
    errorMessage.offsetHeight;
    errorMessage.style.animation = 'shake 0.5s ease';
    
    setTimeout(() => {
        errorMessage.style.display = 'none';
    }, 5000);
}

document.querySelectorAll('input[name="fromUnit"], input[name="toUnit"]').forEach(radio => {
    radio.addEventListener('change', () => {
        const fromUnit = document.querySelector('input[name="fromUnit"]:checked').value;
        const toUnit = document.querySelector('input[name="toUnit"]:checked').value;
        
        if (fromUnit === toUnit) {
            const availableUnits = ['celsius', 'fahrenheit', 'kelvin'].filter(unit => unit !== fromUnit);
            const randomUnit = availableUnits[Math.floor(Math.random() * availableUnits.length)];
            
            if (radio.name === 'fromUnit') {
                document.querySelector(`input[name="toUnit"][value="${randomUnit}"]`).checked = true;
            } else {
                document.querySelector(`input[name="fromUnit"][value="${randomUnit}"]`).checked = true;
            }
            
            const changedRadio = radio.name === 'fromUnit' ? 
                document.querySelector(`input[name="toUnit"][value="${randomUnit}"]`) :
                document.querySelector(`input[name="fromUnit"][value="${randomUnit}"]`);
            
            const optionContent = changedRadio.parentElement.querySelector('.option-content');
            optionContent.style.animation = 'pulse 0.5s ease';
            setTimeout(() => {
                optionContent.style.animation = '';
            }, 500);
        }
    });
});

document.addEventListener('DOMContentLoaded', () => {
    temperatureInput.focus();
    
    convertBtn.addEventListener('click', () => {
        if (!convertBtn.classList.contains('loading')) {
            convertBtn.classList.add('loading');
            convertBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i><span>Converting...</span>';
            
            setTimeout(() => {
                convertBtn.classList.remove('loading');
                convertBtn.innerHTML = '<i class="fas fa-magic"></i><span>Convert Temperature</span>';
            }, 1000);
        }
    });
    
    document.querySelectorAll('.unit-panel').forEach(panel => {
        panel.addEventListener('mouseenter', () => {
            panel.style.transform = 'translateY(-2px)';
        });
        
        panel.addEventListener('mouseleave', () => {
            panel.style.transform = 'translateY(0)';
        });
    });
    
    convertBtn.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && e.target.tagName !== 'INPUT') {
            e.preventDefault();
        }
    });
    
    const shapes = document.querySelectorAll('.shape');
    shapes.forEach((shape, index) => {
        shape.style.animationDelay = `${index * -5}s`;
    });
});

const style = document.createElement('style');
style.textContent = `
    .convert-btn.loading {
        pointer-events: none;
        opacity: 0.8;
    }
    
    .convert-btn.success {
        background: linear-gradient(135deg, var(--success-color), var(--primary-color)) !important;
        transform: scale(1.02);
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .unit-option input[type="radio"]:checked + .option-content .unit-icon {
        animation: bounce 0.5s ease;
    }
    
    @keyframes bounce {
        0%, 20%, 60%, 100% { transform: translateY(0); }
        40% { transform: translateY(-10px); }
        80% { transform: translateY(-5px); }
    }
`;
document.head.appendChild(style);
