import mongoose, { connect } from "mongoose";

const connectTODB = async()=>{
    try{
        const {connection} = await mongoose.connect(
            "mongodb+srv://userdb:1G8GMmZdHbbMVOjt@cluster0.hkbuoog.mongodb.net/Blog_db?retryWrites=true&w=majority&appName=Cluster0"
        )

        if (connection){
            console.log(`connect to DB ${connection.host}`)
    }
    }catch(e){
        console.log("Failed to connect",e.message)
    }
} 

export default connectTODB