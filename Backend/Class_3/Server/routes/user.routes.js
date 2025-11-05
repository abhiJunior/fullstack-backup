import { Router } from "express";   
import { createUserDetail,getUserDetail,getUsersDetail,updateUserDetail,deleteUserDetail} from "../controller/user.controller.js";
const route = Router()

route.get("/",getUsersDetail)
route.get("/:userId",getUserDetail)
route.post("/",createUserDetail)
route.put("/:userId",updateUserDetail)
route.delete("/:userId",deleteUserDetail)

export default route