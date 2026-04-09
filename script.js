var inputvalue = document.querySelector('#sample');
var btn = document.querySelector('#btn');
var time = document.querySelector('#time');

var totalsec = 0;
var workingid = 0;

btn.addEventListener('click', () => {

    if (btn.innerHTML === "Start") {

        btn.innerHTML = "Stop";
        totalsec = inputvalue.value * 60;

        workingid = setInterval(() => {

            let newValue = totalsec % 60;
            let newMin = Math.floor(totalsec / 60);

            let str = `${newMin}:${newValue}`;
            time.innerHTML = str;
            totalsec--;

            if (totalsec < 0) {
                clearInterval(workingid);
                    btn.innerHTML = "Start";
                    inputvalue.value = '0';
                    totalsec = 0;
            }
            if (newMin < 10 && newValue < 10) {
                time.innerHTML = `0${newMin} : 0${newValue}`;
            }
        }, 1000);
    }
    else {

        clearInterval(workingid);
        btn.innerHTML = "Start";
        inputvalue.value = '';
        totalsec = 0;
        time.innerHTML="00 : 00";
    }
});