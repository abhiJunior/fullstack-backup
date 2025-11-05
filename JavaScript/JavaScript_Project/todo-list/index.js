
const inputRef = document.querySelector('input');
const listItemRef = document.querySelector('.list-item');
const buttonRef = document.querySelector('button');


let task = undefined
inputRef.addEventListener('change',function(e){
    const h3Ref = document.createElement('h3') // creating h3
    const spanRef = document.createElement('span') // creating span for cross sign to add delete functionality
    const divRef = document.createElement('div') // this is parent div to do appending h3 and span inside it
    h3Ref.innerText = e.target.value
    
    spanRef.innerHTML = '<i class="fa-sharp-duotone fa-solid fa-xmark"></i>';
    
    divRef.appendChild(h3Ref)
    divRef.appendChild(spanRef)
    divRef.classList.add('todo')
    listItemRef.appendChild(divRef) /// at last appending all this to list-Item
    task = e.target.value
    e.target.value = ""


})

buttonRef.addEventListener("click",function(e){

    if (task != undefined){
        console.log(task)
        const h3Ref = document.createElement('h3')
        const spanRef = document.createElement('span')
        const divRef = document.createElement('div')
        h3Ref.innerText = task
        
        spanRef.innerHTML = '<i class="fa-sharp-duotone fa-solid fa-xmark"></i>';
        
        divRef.appendChild(h3Ref)
        divRef.appendChild(spanRef)
        divRef.classList.add('todo')
        listItemRef.appendChild(divRef) /// at last appending all this in  list-Item
        inputRef.value = ""
        
    }

})

listItemRef.addEventListener('click', function(e) {
    if (e.target.closest('span')) {
        const todoDiv = e.target.closest('.todo');
        if (todoDiv) {
            todoDiv.classList.toggle('delete'); // toggle strikethrough
        }
    }
});
