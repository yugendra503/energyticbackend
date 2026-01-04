const mongoose=require("mongoose")
const crudSchema=new mongoose.Schema({
    coursename:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    instructor:{
        type:String,
        required:true
    },
  
})

module.exports=mongoose.model("cruds",crudSchema)