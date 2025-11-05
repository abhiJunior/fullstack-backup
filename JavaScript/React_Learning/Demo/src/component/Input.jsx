import { useEffect,useState } from "react"
function Input(){
    const [input,setInput] = useState("")
    const [data , setData] = useState([])
    const [filtered,setFiltered] = useState([])
    
    const fetchData = async()=>{
        const response = await fetch("https://dummyjson.com/products")
        const res = await response.json()
        console.log(res.products)
        setData(res.products)
        console.log("data",data)
    }
    
    const filteredData = ()=>{
        if (input === ""){
            setFiltered(data)
            
        }else{
            const filt = data.filter((item)=>{
                return item.title.toLowerCase().includes(input.toLowerCase())
            })
           
            setFiltered(filt)
            
        }
    }
    useEffect(()=>{
        
        fetchData()

    },[])

    useEffect(()=>{
        
        filteredData()
        console.log("filtered",filtered)
    },[input,data])

    
    return (
        <>
            <h1>Search type Amazon</h1>
            <input type="text" onChange={(e)=> setInput(e.target.value)} />
            <div>
                <ul>
                    { input&&
                        filtered.map((item)=>{
                            return (
                                <li >{item.title}</li>
                            )
                        })
                    }
                </ul>
            </div>
        </>
    )
}

export default Input