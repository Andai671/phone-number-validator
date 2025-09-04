const checkBtn = document.getElementById('check-btn');
const clearBtn = document.getElementById('clear-btn');
const userInput = document.getElementById('user-input');
const resultsDiv = document.getElementById('results-div');

// function to clear userInput
const clearResults = () => {
    resultsDiv.textContent = "";
    userInput.value = "";
}

clearBtn.addEventListener('click',clearResults);

// Number validation logic
const validatePhoneNumber = (input) => {
        const regex = /^(1\s?)?(\(\d{3}\)|\d{3})[- ]?\d{3}[- ]?\d{4}$/;
        return regex.test(input);
    }



const checkInput = () => {

    const inputValue = userInput.value.trim();
    

    if(inputValue === "") {
        alert('Please provide a phone number');
    } else {
        resultsDiv.textContent = validatePhoneNumber(inputValue) ? `Valid US number: ${userInput.value}` : `Invalid US number: ${userInput.value}`;
    }
}


checkBtn.addEventListener('click',checkInput);