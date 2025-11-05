
// apple to apple comparision between http module and express

const express = require("express");

const app = express();

app.get("/",(req,res)=>{
    res.send("This is Home")
})

app.get("/about",(req,res)=>{
    res.send("This is about")
})

app.get("/contact",(req,res)=>{
    res.send("This is Contact")
})

app.get("/user",(req,res)=>{
    res.send("User data")
})

app.get("/api/products",(req,res)=>{
    const Product = [
        {
            id : 1,
            name : "Product 1"
        },
                {
            id : 2,
            name : "Product 2"
        },
                {
            id : 3,
            name : "Product 3"
        },
    ]
    try{
        res.statusCode = 200
        res.send(JSON.stringify(Product))
    }catch{
        res.statusCode = 500 
        res.send("sever is not working") 
    }
})

app.get("*",(req,res)=>{
    res.statusCode = 200
    res.send("Hello World")
})

app.listen(5010,(req,res)=>{
    console.log("Server is running at http://localhost:5010")
})