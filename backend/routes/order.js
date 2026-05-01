const router=require('express').Router();
const {authenticationToken}=require('./userAuth');
const User=require('../models/user');
const Order=require('../models/order');
const Book=require('../models/book');
router.post('/place-order',authenticationToken,async(req,res)=>{
    try{
      const {id}=req.headers;
      const {order}=req.body;
      for(const ordersData of order){
        const newOrder=new Order({user:id,book:ordersData._id});
        const orderOut=await newOrder.save();
        await User.findByIdAndUpdate(id,{$push:{orders:orderOut}});
        await User.findByIdAndUpdate(id,{$pull:{cart:ordersData}});
      }
      return res.json({status:"success",message:"Order placed successfully"})
    }
    catch(error){
        res.status(500).json({message:"Internal server error"});
    }
});
router.get('/get-order-history',authenticationToken,async(req,res)=>{
  try{
      const {id}=req.headers;
      const userData=await User.findById(id).populate({
        path:'orders',
        populate:{path:"book"}
      })
      console.log(userData)
      const orderData=userData.orders.reverse();
      return res.json({status:"Success",data:orderData});
  }
  catch(error){
    res.status(500).json({message:"Internal server error"});
  }
});
router.get('/get-all-orders',authenticationToken,async(req,res)=>{
  try{
      const userData=await Order.find().populate({path:"book"}).populate({path:"user"}).sort({createdAt:-1});
      return res.json({status:"Success",data:userData});
  }
  catch(error){
    res.status(500).json({message:"Internal server error"});
  }
});
router.put('/update-status/:id',authenticationToken,async(req,res)=>{
  try{
      const {id}=req.params;
      await Order.findByIdAndUpdate(id,{status:req.body.status});
      return res.json({status:"Success",message:"status updated successfully"});
  }
  catch(error){
    res.status(500).json({message:"Internal server error"});
  }
})
module.exports=router;
