import express from "express"
import blogRouter from "./routes/blog.routes.js";
import connectTODB from "./config/DBconfig.js";
import { renderedBlogDetail, renderedBlogs } from "./controller/blog.controller.js";
const app = express();

app.set("view engine","ejs")

app.use(express.json())
app.use("/blogs/:blogId",renderedBlogDetail)
app.use("/blogs",renderedBlogs)

app.use("/api/blog",blogRouter)

app.get("*",(req,res)=>{
    res.status(200).send("Server is running")
})

app.listen(5050,async()=>{
    await connectTODB()
    console.log("Server is running at http://localhost:5050")
})