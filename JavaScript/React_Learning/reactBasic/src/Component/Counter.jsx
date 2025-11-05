import { useState } from "react";
const Counter = ()=>{
    const [count , setCount] = useState(0)
    function handleIncrement(){
        if (count >= 10){
            return 
        }else{
            setCount(count + 1)
        }

    }

    function handleDecrement(){
        if (count <= 0){
            return 
        }else{
            setCount(count - 1)
        }
    }
    return (
        <>
            <h1>Counter Component</h1>
            <h2>{count}</h2>
            <button type="button" onClick={handleIncrement}>increment</button>
            <button type="button" onClick={handleDecrement}>decrement</button>
        </>
    )
}

export default Counter;