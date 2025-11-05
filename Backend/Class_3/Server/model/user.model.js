import { model, Schema } from "mongoose";

const userSchema = new Schema({
    id : {
        type : Number
    },
    name: {
        type: String,
    },
    age : {
        type: Number,
    },
    email : {
        type: String,
    },
    house : {
        type : String,
    }
})

const User = model("User",userSchema)
export default User