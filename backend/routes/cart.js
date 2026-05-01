const router=require('express').Router();
const User=require('../models/user');
const {authenticationToken}=require('./userAuth');
const book=require('../models/book');

router.put('/add-to-cart',authenticationToken,async(req,res)=>{
    try{
        const {bookid,id}=req.headers;
        const userData=await User.findById(id);
        const isfav=userData.cart.includes(bookid);
        if(isfav){
            return res.json({status:"Success",message:"book is already in acrt"})
        }
        await User.findByIdAndUpdate(id,{$push:{cart:bookid}});
        return res.status(200).json({message:"book added to cart successfully"});
    }

    catch(error){
        res.status(500).json({message:"Internal server error"});
    }
});
router.put('/remove-from-cart/:bookid',authenticationToken,async(req,res)=>{
    try{
     const {bookid}=req.params;
     const {id}=req.headers;
     await User.findByIdAndUpdate(id,{$pull:{cart:bookid}});
     return res.status(200).json({status:"Success",message:"removed from cart successfully"});  
    }
    catch(error){
        res.status(500).json({message:"Internal server error"});
    }
});
router.get('/get-user-cart',authenticationToken,async(req,res)=>{
    try{
      const {id}=req.headers;
      const userData=await User.findById(id).populate('cart');
      const cart=userData.cart.reverse();
      return res.json({status:"success",data:cart})
    }
    catch(error){
        res.status(500).json({message:"Internal server error"});
    }
})
module.exports=router;