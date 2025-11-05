const openModalButtonRef = document.querySelector(".button .add");
const ModalRef = document.querySelector("main .borad");
const closeButtonRef = document.querySelector(".boradpriorityBox .close");
const textareaRef = document.querySelector(".borad .text-area textarea")
const priorityBoxesRef = document.querySelectorAll('.boradpriorityBox .box');
const ticketSectionRef = document.querySelector(".ticket-section");
const deleteTicketButtonRef = document.querySelector("header .button .delete")
const headerPriorityRef = document.querySelector("header .priorityBox");
const clearbuttonRef = document.querySelector("header .button .clear");


let Tasks

function initailizedlocalStorage(){
    Tasks = getfromlocalStorage()
    if (Tasks === undefined){
        console.log("goes inside it")
        Tasks =  [
                    {
                        id:generateShortId(),
                        description:"Task one",
                        priority:"p1"
                    },
                    {
                        id:generateShortId(),
                        description:"Task 2",
                        priority:"p3"
                    },
                    {
                    id:generateShortId(),
                    description:"Task 3",
                    priority:"p2"
                    }
                ]
        updateInlocalStorage("Tasks",Tasks)
    }
    Tasks = getfromlocalStorage()

}

initailizedlocalStorage()


function generateShortId() {
    return Math.random().toString(36).substring(2, 6);
}




function closeModal(){
    ModalRef.classList.add("hide")
}

function openModal(){
    ModalRef.classList.remove("hide")
}
closeButtonRef.addEventListener("click",function(){
    closeModal()
})

openModalButtonRef.addEventListener("click",function(){
    ModalRef.classList.toggle("hide")
})




function createTicket(task){

    return `
        <div class="ticket-priority" data-priority = ${task.priority} ></div>
        <div class="ticket-id">${task.id}</div>
            <div class="ticket-text-area">
            <textarea disabled name="" id="" >${task.description}</textarea>
                    
            </div>
        <div class="ticket-lock locked">
            <i class="fa-solid fa-lock"></i>
            <i class="fa-solid fa-lock-open"></i>
            
        </div>
        <div class="ticket-undo">
            <i class="fa-solid fa-trash"></i>
        </div>
        
            
        
    
    
    
    `
}
function updateDescription(id, updated_descri) {
    Tasks.forEach(function(task) {
        if (task.id == id) {
            task.description = updated_descri;
            console.log(Tasks);
        }
    });
}


function listTasks(Tasks){
    ticketSectionRef.innerHTML = ""
    Tasks.forEach(function(task){
        const ticketHTML = createTicket(task);
        const ticketRef = document.createElement('div');
        ticketRef.classList.add("ticket-container")
        ticketRef.setAttribute('data-id',task.id)
        ticketRef.innerHTML = ticketHTML
        ticketSectionRef.append(ticketRef)
        const textAreaRef = ticketRef.querySelector(".ticket-text-area textarea");
        textAreaRef.addEventListener('blur',function(e){
            const currentTicketRef = e.target.closest('.ticket-container');
            const currentTicketIdRef = currentTicketRef.getAttribute("data-id");
            updateDescription(currentTicketIdRef,textAreaRef.value)
            updateInlocalStorage(Tasks)
        })

    })
}


textareaRef.addEventListener("keyup",function(e){
    
    if (e.key == "Shift"){
        const description = e.target.value;
        const priority = getSelectedClassFromBox()
        console.log(description,priority)
        const uuid = generateShortId();
        Tasks.push({
            id : uuid,
            description : description,
            priority : priority
        });
        updateInlocalStorage(Tasks)
        listTasks(Tasks)

        e.target.value = ""
        closeModal()
    }
})

function getSelectedClassFromBox(){
    let priority = ""
    priorityBoxesRef.forEach(function(singleBoxRef,idx){
        if([...singleBoxRef.classList].includes("selected")){
            priority = `p${idx + 1}`
        }
        
    })
    return priority
}


function removeSelectedClassFromBox(){
    priorityBoxesRef.forEach(function(singleBoxRef){
        singleBoxRef.classList.remove("selected");
    })
}

function addSelectedClassToCurrentBox(boxRef){
    boxRef.classList.add("selected")
}
priorityBoxesRef.forEach(function(box){
    box.addEventListener("click",function(e){
        // remove selected class form boxes
        removeSelectedClassFromBox()
        addSelectedClassToCurrentBox(e.target)
        // add selected class to current box
    })
})



ticketSectionRef.addEventListener('click',function(e){
    if ([...e.target.classList].includes('fa-solid')){
        
        const currentTicketRef = e.target.closest('.ticket-container');
  
        const currentTicketIdRef = currentTicketRef.getAttribute("data-id");
        const currentTextAreaRef = currentTicketRef.querySelector(".ticket-text-area textarea");
        const lockRef = currentTicketRef.querySelector(".ticket-lock");
        const isEditable = lockRef.classList.contains('locked');
        if (isEditable){
            lockRef.classList.remove("locked");
            currentTextAreaRef.removeAttribute("disabled")
        }
        else{
            lockRef.classList.add("locked");
            currentTextAreaRef.setAttribute("disabled",true)
        }
        // add unlock icon 
        // remove disabled attribute from textarea
        // update the description with updated description  

    }

    if (e.target.classList.contains("fa-trash")){

        const currentTicketRef = e.target.closest('.ticket-container');
        const currentTicketIdRef = currentTicketRef.getAttribute("data-id");
        console.log(currentTicketIdRef)
        deleteFunctionality(currentTicketIdRef)
        listTasks(Tasks)
        
    }

    if (e.target.classList.contains("ticket-priority")){
        changePriority(e.target)
    } 





})

function deleteFunctionality(id){
    Tasks = Tasks.filter(Task => Task.id != id);
    console.log(Tasks)
    updateInlocalStorage(Tasks)
}

listTasks(Tasks) 


function updateInlocalStorage(Tasks){
        localStorage.setItem("Tasks",JSON.stringify(Tasks));
    

}

function getfromlocalStorage(){
    let tasksData = (localStorage.getItem("Tasks"))
    return tasksData ? JSON.parse(tasksData) : undefined
    
}

deleteTicketButtonRef.addEventListener("click",function(ev){
    ticketSectionRef.classList.toggle("undo")
})

headerPriorityRef.addEventListener("click",function(ev){
    if (ev.target.classList.contains("box")){
        pf = ev.target.getAttribute("data-id")
        console.log(pf)
        const filterTask = Tasks.filter(Task => Task.priority === pf)
        listTasks(filterTask)
    }
})

clearbuttonRef.addEventListener("click",function(ev){
    listTasks(Tasks)
})

function getNextPriority(prioritystr){
    const priority = Number(prioritystr.split("p")[1]);
    
    const priorities = [1,2,3,4];
    
    return `p${(priority % priorities.length) + 1 }`      
}
function changePriority(domref){
    const currentPriority = domref.getAttribute("data-priority")
    const currentTicketRef = domref.closest('.ticket-container');
    const currentTicketIdRef = currentTicketRef.getAttribute("data-id");
    const nextPriority = getNextPriority(currentPriority)
    domref.setAttribute("data-priority",nextPriority)
    
    impactedTask= Tasks.find(task => task.id == currentTicketIdRef)
    impactedTask.priority = nextPriority
    updateInlocalStorage(Tasks)
        
    
}

