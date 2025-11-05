
import { addTask,getInput } from '../../redux/slice/todoSlice'

import { useSelector,useDispatch } from 'react-redux'
function Todo() {
    const {tasks,input} = useSelector((store)=>store.todoState) 
    console.log(tasks)
    console.log(input)
    const dispatch = useDispatch()
    // const [input,setInput] = useState("")
    const handleAdd = ()=>{
        dispatch(addTask(input))
        dispatch(getInput(""))
    }
    // const tasks = [
    //     {
    //         id : 1,
    //         description : "Task 1",
    //         isCompeleted : false
    //     },
    //     {
    //         id : 2,
    //         description : "Task 2",
    //         isCompeleted : false
    //     },
    //     {
    //         id : 3,
    //         description : "Task 3",
    //         isCompeleted : false
    //     }
    // ]
    
    console.log(input)
  return (
    <div className='todo-container'>
        <div className='todo'>
            <input type="text" name="" id="" value={input} onChange={(e)=>dispatch(getInput(e.target.value))} />
            <button type="button" onClick={handleAdd}>Add</button>
        </div>
        <ul>
            {
                tasks.map((task)=>{
                    return (
                        <li key={task.id}>{task.description}</li>
                    )
                })
            }
        </ul>
      
    </div>
  )
}

export default Todo
