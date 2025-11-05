import mongoose from "mongoose";

const connectToDB = async()=>{
    try{
        const {connection} = await mongoose.connect(
            "mongodb+srv://userdb:mfRsK6Yp7u8NSkCy@cluster0.hkbuoog.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"
        )

        if (connection){
            console.log(`Connected to database:${connection.host}`)
        }
    }catch(e){
        console.log("failed to connect",e.message)
    }
}

export default connectToDB