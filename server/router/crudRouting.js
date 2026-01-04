const express =require("express")
const Crud=require("../model/crudModel")
const crudRouting=express.Router();

crudRouting.post('/crud', async(req,res)=>{
    try{
    const cruddata=new Crud(req.body);
    const result=await cruddata.save();
    res.send(result);
    }
    catch(err){
        res
        .status(500)
        .send({error:"Failed to add Crud ",details:err.message}) }
})


crudRouting.get("/crud",async(req,res)=>{
    try{
       const crud=await Crud.find();
       res.send(crud);
    }
      catch(err){
        res
        .status(500)
        .send({error:"unable to get Crud Data ",details:err.message}) }
})


crudRouting.delete("/crud/:sid",async(req,res)=>{
    try{
       const crud=await Crud.deleteOne({_id:req.params.sid});
       res.send("Crud Deleted Successfully");
    }
      catch(err){
        res
        .status(500)
        .send({error:"unable to Delete Crud Data ",details:err.message}) }
})





crudRouting.get("/crud/:sid",async(req,res)=>{
    try{
       const crud=await Crud.findOne({_id:req.params.sid});
       res.send(crud);
    }
      catch(err){
        res
        .status(500)
        .send({error:"unable to get Crud Data",details:err.message}) }
})





crudRouting.put("/crud/:sid",async(req,res)=>{
    try{
       const crud=await Crud.updateOne(
        {_id:req.params.sid},
        {$set:req.body}
      );
       res.send(crud);
    }
      catch(err){
        res
        .status(500)
        .send({error:"unable to Update crud Data",details:err.message}) }
})




module.exports=crudRouting;