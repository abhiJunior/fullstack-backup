
import express from "express"
import userRouter from "./routes/user.routes.js"
const app = express();

app.use(express.json());

app.use("/api/user",userRouter)

app.all("*",(req,res)=>{
    res.status(200).send("Hello from the Server")
})

app.listen(5000,()=>{
    console.log("Sever is running at http://localhost:5000")
})