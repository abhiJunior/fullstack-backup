import { createSlice } from "@reduxjs/toolkit";

const todoSlice = createSlice({
    name: "todoSlice",
    initialState: {
        tasks : [
            {
                id: 1,
                description: "Task 1",
                isCompeleted: false
            },
            {
                id: 2,
                description: "Task 2",
                isCompeleted: false
            },
            {
                id: 3,
                description: "Task 3",
                isCompeleted: false
            }
        ],
        input : ""

    },
    reducers:{
        getInput : (state,actions)=>{
            state.input = actions.payload
        },
        addTask : (state,actions)=>{
            const newTask = {
                id : state.tasks.length + 1,
                description : actions.payload,
                isCompeleted:false
            }
            state.tasks = [...state.tasks,newTask]
        }
    }
})

export const {addTask,getInput} = todoSlice.actions
export default todoSlice.reducer