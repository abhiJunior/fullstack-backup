let month = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sept",
    "Oct",
    "Nov",
    "Dec"
]
const MonthRef = document.querySelector(".container .buttons .month");
const yearRef = document.querySelector(".container .buttons .year")
const calenderRef = document.querySelector(".container .calender")
const todaybuttonRef = document.querySelector(".container .today");
const nextbuttonRef = document.querySelector(".container .buttons .next");
const prevbuttonRef = document.querySelector(".container .buttons .prev");

const todayDate = new Date()

const mothFragment = document.createDocumentFragment()
function generateMonth() {
    month.forEach(function(item,idx){
        const optionRef = document.createElement("option")
        optionRef.innerText = item
        optionRef.setAttribute("data-id",idx)
        optionRef.value = idx 
        optionRef.selected = todayDate.getMonth() === idx
        mothFragment.appendChild(optionRef)
    })
    MonthRef.appendChild(mothFragment);
}
const yearFragment = document.createDocumentFragment()
function generateYear() {
    const currYear = todayDate.getFullYear()
    for (let i = currYear - 10 ; i <= currYear + 10; i ++){
        const optionRef = document.createElement("option")
        optionRef.innerText = i
        optionRef.value = i
        optionRef.selected = todayDate.getFullYear() === i
        yearFragment.appendChild(optionRef)
    }
    yearRef.appendChild(yearFragment);
}






function generateDays(month,year) {
    const startDay = new Date(year,month,1).getDay();
    calenderRef.innerHTML = ""
    const totalDaysInMonth = new Date(year,month + 1,0).getDate()
    const datesFragment = document.createDocumentFragment()
    for (let i = 0 ; i < startDay ; i++){
        const spanRef = document.createElement("span");
        datesFragment.appendChild(spanRef)
    }

    for (let j = 1; j <= totalDaysInMonth;j ++){
        const spanRef = document.createElement("span");
        spanRef.setAttribute("data-id",j)
        spanRef.classList.add("days")
        spanRef.innerText = j  
        datesFragment.appendChild(spanRef)
        

    }
    calenderRef.appendChild(datesFragment)

}

MonthRef.addEventListener("change",function(ev){
    const selectedMonth = ev.target.value;
    const selectedYear = yearRef.value
    generateDays(selectedMonth,selectedYear)
})

yearRef.addEventListener("change",function(ev){
    const selectedMonth = MonthRef.value;
    const selectedYear = ev.target.value;
    generateDays(selectedMonth,selectedYear)
})

todaybuttonRef.addEventListener("click",function(ev){
    const currMonth = todayDate.getMonth()
    const currYear = todayDate.getFullYear()
    MonthRef.value = currMonth
    yearRef.value = currYear
    generateDays(currMonth,currYear)
})

nextbuttonRef.addEventListener("click",function(){
    let selectedMonth = +MonthRef.value;
    let selectedYear = +yearRef.value
    if (selectedMonth === 11){
        
        MonthRef.value = 0
        yearRef.value = selectedYear + 1
        generateDays(0,selectedYear + 1)
    }else{
        MonthRef.value = selectedMonth + 1
        yearRef.value = selectedYear
        generateDays(selectedMonth + 1,selectedYear)
    }
    
})

prevbuttonRef.addEventListener("click",function(){
    let selectedMonth = +MonthRef.value;
    let selectedYear = +yearRef.value
    if (selectedMonth == 0){
        MonthRef.value = 11
        yearRef.value = selectedYear - 1
        generateDays(11,selectedYear - 1)
    }else{
        MonthRef.value = selectedMonth - 1
        yearRef.value = selectedYear
        generateDays(selectedMonth - 1,selectedYear)
    }
    
})



generateMonth()
generateYear()
generateDays(5,2025);
