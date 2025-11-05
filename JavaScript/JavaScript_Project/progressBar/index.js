const startRef = document.querySelector(".buttons .start");
const stopRef = document.querySelector(".buttons .stop");
const restartRef = document.querySelector(".buttons .restart");
const progressBarRef = document.querySelector(".progress .progress-bar");

let intervalRef 
function renderedProgressValue() {
    intervalRef = setInterval(() => {
        let newValue = getProgressValue() + 8;
        setProgressValue(newValue)
        if (newValue >= 100){
            clearInterval(intervalRef)
        }

    }, 1000);
}

function getProgressValue() {
    return +progressBarRef.style.width.split("%")[0];

    
}
function stopProgress() {
    clearInterval(intervalRef)
}

function setProgressValue(value) {
    progressBarRef.style.width = `${value}%`
}


startRef.addEventListener("click",function(){
    renderedProgressValue();
})

stopRef.addEventListener("click",function(){
    stopProgress()
    
})

restartRef.addEventListener("click",function(){
    setProgressValue(0)
})
