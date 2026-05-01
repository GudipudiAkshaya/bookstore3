const router=require('express').Router();
const User=require('../models/user');
const {authenticationToken}=require('./userAuth');

router.put('/add-book-to-fav',authenticationToken,async(req,res)=>{
    try{
       const {bookid,id}=req.headers;
       const userData=await User.findById(id);
       const isbookfav=userData.favourites.includes(bookid);
       if(isbookfav){
        return res.status(200).json({message:"Book is already in fav"})
       }
       await User.findByIdAndUpdate(id,{$push:{favourites:bookid}});
       return res.status(200).json({message:"book is added to fav"})
    }
    catch(error){
         res.status(500).json({message:"internal server error"});
    }
});
router.put('/remove-book-from-fav',authenticationToken,async(req,res)=>{
    try{
       const {bookid,id}=req.headers;
       const userData=await User.findById(id);
       const isbookfav=userData.favourites.includes(bookid);
       if(isbookfav){
        await User.findByIdAndUpdate(id,{$pull:{favourites:bookid}});
       }
      
       return res.status(200).json({message:"book is removed from fav"})
    }
    catch(error){
         res.status(500).json({message:"internal server error"});
    }
});
router.get('/get-fav-books',authenticationToken,async(req,res)=>{
    try{
     const {id}=req.headers;
     const userData=await User.findById(id).populate('favourites')
    
     const fav=userData.favourites;
     return res.json({status:"success",data:fav});

    }
    catch(error){
        res.status(500).json({message:"internal server error"});
    }
})
module.exports=router;