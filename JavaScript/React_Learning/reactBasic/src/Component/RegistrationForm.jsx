
// Username 
// phone 
// email
// Batch 
// password

// import { useState } from "react"
// const RegistrationForm = () =>{
    
//     const [Username , setUsername] = useState("")
//     const [PhoneNo , setPhoneNo] = useState("")
//     const [Password , setPassword] = useState("")
//     const [Batch , setBatch] = useState("")
//     const handleUser = (e)=>{
//         setUsername(e.target.value)
//     }
//     const handlephone = (e)=>{
//         setPhoneNo(e.target.value)
//     }
//     const handlepassword = (e)=>{
//         setPassword(e.target.value)
//     }
//     const handlebatch = (e)=>{
//         setBatch(e.target.value)
//     }
//     const handleSubmit = (e)=>{
//         e.preventDefault()
//         let data = {
//             Username,
//             PhoneNo,
//             Password,
//             Batch

//         }
//         setUsername("")
//         setPhoneNo("")
//         setPassword("")
//         setBatch("")
//         console.log(data)
//     }
//     return (
//         <>
//             <form action="" onSubmit={handleSubmit}>
//                 <div>
//                     <label >UserName</label>
//                     <input type="text" name="username" id=""  value={Username} onChange={handleUser}/>
//                 </div>

//                 <div>
//                     <label >Phone No</label>
//                     <input type="number" name="phone" id="" value={PhoneNo} onChange={handlephone} />
//                 </div>

//                 <div>
//                     <label >Password</label>
//                     <input type="password" name="password" value={Password} id="" onChange={handlepassword} />
//                 </div>

//                 <label htmlFor="">Select Batch</label>
//                 <select name="batch" id="" value={Batch} onChange={handlebatch}>
//                     <option value="Frontend">Frontend</option>
//                     <option value="Backend">Backend</option>
//                     <option value="Fullstack">Fullstack</option>
//                     <option value="DSA">DSA</option>
//                 </select>
//                 <div>
//                     <button type="submit">Submit</button>
//                 </div>
                

//             </form>
//         </>
//     )
// }

// export default RegistrationForm


//                   USING SINGLE USESTATE HOOK ABLE TO ACHIEVE FORM HANDLING

import { useState } from "react"
const RegistrationForm = () =>{
    
    const [formData , setFormData] = useState({
        UserName : "",
        Phone : "",
        Password : "",
        Batch : ""
    })
    console.log("Rerendered")
    
   const handleData = (e)=>{
        setFormData({...formData,[e.target.name] : e.target.value})
   }
    
    const handleSubmit = (e)=>{
        e.preventDefault()
        console.log(formData)
    }
    return (
        <>
            <form action="" onSubmit={handleSubmit} >
                <div>
                    <label >UserName</label>
                    <input type="text" name="UserName" id=""  value={formData.UserName} onChange={handleData} />
                </div>

                <div>
                    <label >Phone No</label>
                    <input type="number" name="Phone" id="" value={formData.Phone}  onChange={handleData}   />
                </div>

                <div>
                    <label >Password</label>
                    <input type="password" name="Password" value={formData.Password} id=""  onChange={handleData} />
                </div>

                <label htmlFor="">Select Batch</label>
                <select name="Batch" id="" value={formData.Batch}  onChange={handleData}  >
                    <option value="Frontend">Frontend</option>
                    <option value="Backend">Backend</option>
                    <option value="Fullstack">Fullstack</option>
                    <option value="DSA">DSA</option>
                </select>
                <div>
                    <button type="submit">Submit</button>
                </div>
                

            </form>
        </>
    )
}

export default RegistrationForm