// let do crud operations
import express from "express";
import { usersDetail, userDetail,createUser,updateUser, deleteUser } from "../controller/user.controller.js";
const router = express.Router();

router.get("/",usersDetail)

router.get("/:userId",userDetail)

router.post("/",createUser)

router.put("/:userId",updateUser)

router.delete("/:userId",deleteUser)


export default router