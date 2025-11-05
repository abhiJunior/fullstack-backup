import {useState,useEffect,useRef} from "react"
function StartTimer(){
    const [seconds,setSeconds] = useState(0)
    const timerRef = useRef(null)
    const timer = ()=>{
        timerRef.current = setInterval(()=>{
            setSeconds((prev)=> prev + 1)
        },1000)
    }
    useEffect(()=>{
        timer()
        return ()=>{
            console.log(timerRef)
            clearInterval(timerRef.current)
        }
    },[])
    function Time(){
        const minutes = `0${Math.floor( seconds/60)}`.slice(-2)
        const second = `0${seconds % 60}`.slice(-2)
        return `${minutes}:${second}`
    }
    return (
        <>
            <h1>StartTimer</h1>
            <div>
                <span>{Time()}</span>
            </div>
        </>
    )
}

export default StartTimer