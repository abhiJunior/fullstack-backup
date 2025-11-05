import { useState } from "react"
const ToDo = () =>{

    const [task,setTask] = useState("");

    const [items,setItems] = useState([
        {
            Task:"item 1",
            id : "1",
            compeleted : ""
        },
        {
            Task:"item 2",
            id : "2",
            compeleted : ""
        },
        {
            Task:"item 3",
            id : "3",
            compeleted : true
        },
        {
            Task:"item 4",
            id : "4",
            compeleted : true
        },

    ]);

    function handleAdd(){
        if (task === ""){
            return;
        }
        let newtask = {
            Task : task,
            id : Math.random(),
            compeleted : ''
        }
        let updatedTask = [...items]
        updatedTask.push(newtask)
        setItems(updatedTask)
        setTask('')

    }
    
    const handleInput = (e)=>{
        setTask(e.target.value)
    }
    
    
    return (
        <>
            <h1 className="header">To Do list</h1>
            <div>
                <input type="text" name="" id="" value={task}  placeholder="Enter Your Task" onChange={handleInput} />
                <button onClick={handleAdd}>Add</button>
                <ul>
                    {
                        items.map((items)=>{
                            return <li className={items.compeleted ? "completed" : ""} key={items.id}>{items.Task}</li>
                        })
                    }

                </ul>
            </div>
        </>
    )
}

export default ToDo


// complete delete functionality