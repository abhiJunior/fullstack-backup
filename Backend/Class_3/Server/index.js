import express from "express"
import connectToDB from "./config/mongoDB.js"
import userRoute from "./routes/user.routes.js"
const app = express()

app.use(express.json())

app.use("/api/user",userRoute)
app.get("*",(req,res)=>{
    res.status(200).send("Sever is working properly")
})

app.listen(5030,async()=>{
    await connectToDB();
    console.log("Sever is running at http://localhost:5030")
})