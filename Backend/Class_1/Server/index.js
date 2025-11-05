const http = require("http")

const server = http.createServer((req,res)=>{
    if (req.url === "/"){
        res.write("Hello this is data you get when hit this endpoint")
        res.end();
    }

    if (req.url === "/home"){
        res.write("Hello this is home")
        res.end();
    }

    if (req.url === "/about"){
        res.write("Hello this is about")
        res.end();
    }

    if (req.url === "/api/products"){
        const products = [
            {
                id : 1,
                name : 'Product 1'
            },
            {
                id : 2,
                name : 'Product 2'
            },
            {
                id : 3,
                name : 'Product 3'
            },
        ]
        res.setHeader("Content-Type","application/json")
        try{
            res.end(JSON.stringify(products))
        }catch(e){
            res.statusCode = 500;
            res.end("Something went wrong")
        }

    }
    
})

server.listen(5020,()=>{
    console.log("Server is running on http://localhost:5020")
})