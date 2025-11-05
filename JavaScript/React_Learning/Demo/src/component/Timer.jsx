import React from 'react'
import { useState,useEffect,useRef } from 'react'
function Timer() {
    let timerRef = useRef(null)
    const [seconds,setSeconds] = useState(0)
    const timer = ()=>{
        timerRef.current = setInterval(() => {
            setSeconds((prev)=> prev + 1)
        }, 1000);
    }
    useEffect(()=>{
        timer()
        return ()=>{
            clearInterval(timerRef.current)
        }
    },[])
    const fromatted = ()=>{
        const second = `0${seconds%60}`.slice(-2);
        const minutes = `0${Math.floor(seconds/60)}`.slice(-2);
        return `${minutes}:${second}`
    }
  return (
    <div>
      <h1>Timer:{fromatted()}</h1>
    </div>
  )
}

export default Timer
