import { useState,useEffect,useRef } from "react"

function StopWatch(){
    const [second,setSecond] = useState(0)
    const [isrunning , setIsrunning] = useState(false)
    let timerRef = useRef(null)
    const timer = ()=>{
        timerRef.current = setInterval(() => {
            setSecond((prev)=> prev + 1)
        }, 1000);
    }
    const handlestart = ()=>{
        if (!isrunning){
            timer()
            setIsrunning(true)
        }else{
            return
        }
    }

    const handlestop = ()=>{
        if (isrunning){
            clearInterval(timerRef.current)
            setIsrunning(false)
        }else{
            return
        }
    }
    const handlereset = ()=>{
        clearInterval(timerRef.current)
        setSecond(0)
        timer()
    }
    function time(){
        const hours = `0${Math.floor(second / 3600)}`.slice(-2);
        const minutes = `0${Math.floor(second / 60)}`.slice(-2);
        const seconds = `0${Math.floor(second % 60)}`.slice(-2)
        return `${hours}:${minutes}:${seconds}`
    }
    useEffect(()=>{
        if (!isrunning){
            timer()
            setIsrunning(true)
        }
        
    },[])
    return (
        <>
            <h1>StopWatch</h1>
            <div>
                <h2>{time()}</h2>
                <div className="stopwatch">
                    <button type="button" onClick={handlestart}>Start</button>
                    <button type="button" onClick={handlestop}>Stop</button>
                    <button type="button" onClick={handlereset}>Reset</button>
                </div>
            </div>
        </>
    )
}

export default StopWatch