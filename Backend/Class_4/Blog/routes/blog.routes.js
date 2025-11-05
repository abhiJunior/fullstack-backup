
import { Router } from "express";
import { createBlog,getAllBlogs,getBlog } from "../controller/blog.controller.js";
const router = Router()

router.get("/blogs",getAllBlogs)

router.get("/:blogId",getBlog)

router.post("/",createBlog)

export default router