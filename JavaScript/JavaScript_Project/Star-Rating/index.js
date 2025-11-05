const smileys = ["😔","😓","😀","😁","😎"]
const parentRef = document.querySelector(".container .rating");
const smileysRef = document.querySelector(".smileys")
let hoveridx = 0;
let clickidx = 0;
smileys.forEach(function(item ,idx){
    
    const divRef = document.createElement("div");
    divRef.setAttribute("class","star empty");
    divRef.setAttribute("data-id",idx + 1)
    parentRef.appendChild(divRef)

})

parentRef.addEventListener("mouseover",function(ev){
    if (ev.target.classList.contains("star")){
        hoveridx = ev.target.dataset.id;
        
        renderStar(hoveridx)
    }
})

parentRef.addEventListener("click",function(ev){
    if (ev.target.classList.contains("star")){
        clickidx = ev.target.dataset.id;
        renderStar();
        smileysRef.innerText = smileys[clickidx - 1]
        

    }
})

parentRef.addEventListener("mouseout",function(ev){
    if (ev.target.classList.contains("star")){
        
        hoveridx = 0;
        renderStar()
    }
})

function renderStar() {
    const listofstar = document.querySelectorAll(".star");
    
    [...listofstar].forEach(function(item,idx){
        let persistValue = hoveridx || clickidx;
        if (persistValue >= idx + 1 ){
            
            item.classList.remove("empty");
            item.classList.add("full")
        } else{
            item.classList.remove("full");
            item.classList.add("empty")
        }
        
            
        
    })

}




