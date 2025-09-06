document.getElementById('addMoneyBtn')
.addEventListener('click', function(e){
    e.preventDefault();
    const addMoney = getInputFieldValueById('input-field-amount');
    const pinNumber = getInputFieldValueById('pinNumberInput');
    console.log('input value from utilites2', addMoney, pinNumber);


    if (pinNumber === 1234){
        
    const Balance = getTextFieldValueById('Balance');
    if (isNaN (addMoney)) {
        alert('please input amount number');
        return;
        
    }
    if (addMoney <= 0) {
        alert('please input a positive number');
        return;
        
    }
            const newBalance = addMoney + Balance;
        console.log(newBalance);
          document.getElementById('Balance').innerText = newBalance;

        // transtation section
        const p = document.createElement('p');
        p.classList.add('bg-green-500');
        p.innerHTML = `
            added: ${addMoney} tk. new balance : ${newBalance}.
            <br>
        
        `
        document.getElementById('transtation-container').appendChild(p);       
        
    }
    else{
        alert('Wrong pin or password!!')
    }
    
    
});