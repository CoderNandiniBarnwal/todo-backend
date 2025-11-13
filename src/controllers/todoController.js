//CRUD 
//Create:Post
//Read: Get
//Update: Put / Patch
//Delete: Delete

import todoSchema from "../modals/todoSchema.js"

export const createTodo = async(req , res)=>{
    try {
        const {title} = req.body
        const data = await todoSchema.create({title})

        if(data){
            return res.status(201).json({
                success:true,
                message:"Todo Created Successfully",
                data
            })
        }
        
    } catch (error) {
         return res.status(400).json({
                success:false,
                message:"Todo not created"
            })
        
    }
}


export const getAllTodo = async(req , res)=>{
    try {
        const data = await todoSchema.find({})

        if(data){
            return res.status(200).json({
                success:true,
                message:"Todo fetched Successfully",
                data
            })
        }
        
    } catch (error) {
         return res.status(400).json({
                success:false,
                message:"Todo not fetched"
            })
        
    }
}