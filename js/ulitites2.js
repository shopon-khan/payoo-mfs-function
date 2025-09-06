/**
 * sheard function
 * 
 * */ 

function getInputFieldValueById (id){
    const inputValue = document.getElementById(id).value;
    const inputNumber = parseFloat(inputValue);
    console.log(inputValue, inputNumber);
    
    return inputNumber;
};

function getTextFieldValueById (id){
    const textIdValue = document.getElementById(id).innerText;
    const textNumber = parseFloat(textIdValue);
    return textNumber;
        console.log(textIdValue, textNumber);
        
};

function showSectionById(id){
    document.getElementById('add-money-form').classList.add('hidden');
    document.getElementById('cash-out-form').classList.add('hidden');
    document.getElementById('transtation-section').classList.add('hidden');

    document.getElementById(id).classList.remove('hidden');

};