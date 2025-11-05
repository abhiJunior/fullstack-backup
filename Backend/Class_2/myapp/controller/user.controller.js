
import fs from "fs"

import { json } from "stream/consumers"

export const usersDetail = (req,res)=>{
    try{
        const usersData = fs.readFileSync("./user.json");
        res.status(200).send(usersData.toString())
    }catch(e){
        res.status(500).send(e.message)
    }
}

export const userDetail = (req,res)=>{
    const {userId} = req.params
    try{
        const usersData = fs.readFileSync("./user.json");
        const users = JSON.parse(usersData)
        const userData = users.filter((user)=>{
            return user.id == userId
        })
        if (userData.length == 0){
            console.log("going inside")
            res.status(404).send("User not found")
        }
        res.status(200).send(userData)
    }catch(e){
        res.status(500).send(e.message)
    }
    
}

export const createUser = (req,res)=>{
    try{
        const userData = req.body; // new user
        const usersData = JSON.parse(fs.readFileSync("./user.json")) // data i have of user
        // add new user to usersData 
    
        const newUserId = Math.random()*1000
        const userWithId = { id: newUserId, ...userData };
        usersData.push(userWithId)
        fs.writeFileSync("./user.json",JSON.stringify(usersData))
        res.status(201).send(userData)
    } catch(e){
        res.status(500).send(e.message)
    }

}

export const updateUser = (req, res) => {
  try {
    const { userId } = req.params;
    const usersData = JSON.parse(fs.readFileSync("./user.json"));

    // Find user by id
    const userIndex = usersData.findIndex((item) => item.id == userId);

    if (userIndex === -1) {
      return res.status(404).send("User not found");
    }

    // Update the user (merge old and new data)
    usersData[userIndex] = { ...usersData[userIndex], ...req.body };

    // Save back to file
    fs.writeFileSync("./user.json", JSON.stringify(usersData));

    res.status(200).send(usersData[userIndex]);
  } catch (e) {
    res.status(500).send(e.message);
  }
};


export const deleteUser = (req,res)=>{
    try{
        const {userId} = req.params; // new user
        const usersData = JSON.parse(fs.readFileSync("./user.json")) // data i have of user
        // add delete user
        const userIdx = usersData.findIndex((item) => item.id == userId)
        // we want to remove this idex form userdata
        if (!userIdx){
            res.status(404).send("user not found")
        }
        usersData.splice(userIdx,1)   
        fs.writeFileSync("./user.json",JSON.stringify(usersData))
        res.status(201).send(usersData)
    } catch(e){
        res.status(500).send(e.message)
    }

}

