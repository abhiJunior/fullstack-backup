const counterRef = document.querySelector(".container .counter");
const incrementButtonRef = document.querySelector(".container .buttons .increment");
const decrementButtonRef = document.querySelector(".container .buttons .decreament");
const deltaRef = document.querySelector(".bychange input");


function getCounterValue() {
    const value = counterRef.innerText
    return value
}

incrementButtonRef.addEventListener("click",function(ev){
    let currentValue = getCounterValue();
    let num = deltaRef.value;
    currentValue = Number(currentValue) + Number(num)
    counterRef.innerText = currentValue;
})

decrementButtonRef.addEventListener("click",function(ev){
    let currentValue = getCounterValue();
    let num = deltaRef.value;
    currentValue = Number(currentValue) - Number(num)
    if (currentValue >= 0){
        counterRef.innerText = currentValue;
    }
    
})

