document.getElementById('cashoutBtn')
    .addEventListener('click', function (e) {
        e.preventDefault();
        console.log('cash ury  click');
        const cashout = getInputFieldValueById('cash-out-input');

        if (isNaN(cashout)) {
            alert('please input a amount');
            return;
        }

        if(cashout <= 0){
            alert('please input a positive amount');
            return;
        };

        const cashoutInputNumber = parseFloat(cashout);
        console.log(cashoutInputNumber);

        const cashOutPin = getInputFieldValueById('cash-out-pinNumber');
        const cashOutPinNumber = parseFloat(cashOutPin);
        console.log(cashOutPinNumber);
        if (cashOutPinNumber === 1234) {
            const balance = getTextFieldValueById('Balance');
            if ( cashout > balance) {
                alert('you do not have enough balance');
                return;
                
            };
            const newBalance = balance - cashout;
            console.log(newBalance);
            document.getElementById('Balance').innerText = newBalance;

            const div = document.createElement('div');
            div.classList.add('bg-yellow-300');
            div.innerHTML = `
            <h4> Cash Out </h4>
            <p class" text-bold"> cash out ${cashout}. new balance : ${newBalance} </p>
            `
            document.getElementById('transtation-container').append(div);

        } else {
            alert('wrong pin or password')
        }



    });