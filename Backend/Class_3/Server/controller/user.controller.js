import User from "../model/user.model.js"


export const getUsersDetail = async(req,res)=>{
    try{
        const Users = await User.find()
        res.status(200).send(Users)
    }catch(e){
        res.status(404).send("error",e.message)
    }
}

export const getUserDetail = async(req,res)=>{
    try{
        const {userId} = req.params
        const user = await User.findById(userId)
        res.status(200).send(user)
    }catch(e){
        res.status(500).send("erorr",e.message)
    }
}

export const createUserDetail = async(req,res)=>{
    try{
        const newUser = req.body
        const CreatedUser = await User.create(newUser);
        res.status(201).send(CreatedUser)
    }catch(e){
        res.status(500).send(e)
    }
}

export const updateUserDetail = async(req,res)=>{
    try{
        const {userId} = req.params
        const userData = req.body
        const userDetail = await User.updateOne({_id: userId},{$set : userData})
        res.status(200).send(userDetail)
    }catch(e){
        res.status(500).send(e.message)
    }
}


export const deleteUserDetail = async(req,res)=>{
    try{
        const {userId} = req.params;
        const deletedUser = await User.findByIdAndDelete(userId)
        res.status(200).send(deletedUser)
    }catch(e){
        res.status(500).send(e.message)
    }
}