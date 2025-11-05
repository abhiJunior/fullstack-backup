import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../slice/CounterSlice";
import todoReducer from "../slice/todoSlice"


const store = configureStore({
    reducer :{
        counterState : counterReducer,
        todoState : todoReducer
    }
})

export default store