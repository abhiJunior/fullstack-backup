

function Counter({value,handleCountChange}) {
    const decreaseCount = ()=>{
        handleCountChange(-1)
    }
    const increaseCount = ()=>{
        handleCountChange(1)
    }
  return (
    <div className="mt-2">
      <button className=" p-1 text-3xl text-red-400  bg-white mr-2 cursor-pointer" onClick={decreaseCount} type="button">-</button>
      <span className="text-green-500 text-2xl">{value}</span>
      <button className="p-1 text-3xl text-red-400  bg-white ml-2 cursor-pointer" onClick={increaseCount} type="button">+</button>
    </div>
  )
}

export default Counter
