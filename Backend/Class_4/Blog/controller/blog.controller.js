import Blog from "../model/blog.model.js";

export const createBlog = async(req,res)=>{
    try{
        const blogData = req.body
        const data = await Blog.create(blogData)
        res.status(201).send(data)
    }catch(e){
        res.status(500).send(e.message)
    }
}

export const getAllBlogs = async(req,res)=>{
    try{
        const allBlogs = await Blog.find()
        res.status(200).send(allBlogs)
    }catch(e){
        res.status(500).send(e.message)
    }
}

export const getBlog = async(req,res)=>{
    try{
        const {blogId} = req.params
        const blogData = await Blog.findById(blogId)
        res.status(200).send(blogData)
    }catch(e){
        res.status(500).send(e.message)
    }
}

export const renderedBlogs = async(req,res)=>{
    const blogs = await Blog.find()
    res.render("blogList",{blogs})
}

export const renderedBlogDetail = async(req,res)=>{
    const {blogId} = req.params
    const blog = await Blog.findById(blogId)
    res.render("blogDetail",{blog})
}