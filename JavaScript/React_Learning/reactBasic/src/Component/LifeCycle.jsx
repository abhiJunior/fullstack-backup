import { useEffect, useState } from "react"

const LifeCycle = () =>{
    const [Count , setCount] = useState(0)
    const [buttonClickcount , setbuttonClickCount] = useState(0)
    

    useEffect(()=>{
        console.log("Component Did Mount")
        let timerId = setInterval(() => {
            
            setCount((prev)=>{
                console.log(prev)
                return  prev + 1
            })
        },1000);

        return ()=>{
            console.log("Component will UnMount")
            clearInterval(timerId)
        }
    },[])

    useEffect(()=>{
        console.log("Componetn Did Update")
    })
    useEffect(()=>{
        console.log("Component Did Update on buttonClick")
    },[buttonClickcount])

    return (
        <>
            <h1>React Life Cycle Method</h1>
            <h2>Count : {Count}</h2>
            <button onClick={()=>{setbuttonClickCount(buttonClickcount + 1)}}>Click Me</button>
        </>
    )
}

export default LifeCycle