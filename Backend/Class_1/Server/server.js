
const http = require("http")

const server = http.createServer((req,res)=>{
    
    if (req.url === "/"){
        res.statusCode = 200
        res.end("Hi this is Home data ")
    }

    if (req.url === "/about"){
        res.statusCode = 300
        res.end("Hi this is about data")
    }

    if (req.url === "/contact"){
        res.statusCode = 400
        res.end("Hi this is contact data")
    }
    if (req.url === "/api/products"){
        const products = [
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
            res.end(JSON.stringify(products))
        }catch{
            res.statusCode = 500
            res.end("Something went wrong")
        }
    }
})

server.listen(5000,()=>{
    console.log("Server is running on http://localhost:5000")
})