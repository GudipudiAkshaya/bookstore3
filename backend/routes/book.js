const router=require('express').Router();
const User=require('../models/user');
const Book=require('../models/book')
const jwt=require('jsonwebtoken');
const {authenticationToken}=require('./userAuth');
const book = require('../models/book');
router.post('/add-book',authenticationToken,async(req,res)=>{
    try{
        const {url,title,author,price,desc,language}=req.body;
      const {id}=req.headers;
      const user=await User.findById(id);
      if(user.role!=="admin"){
           return res.status(400).json({message:"you dont have access only admin can add books"})
      }
    const book=new Book({
       url,
       title,
       author,
       price,
       desc,
       language
    });
    await book.save();
    res.status(200).json({message:"book added successfully"})
    }
    catch(error){
         res.status(500).json({message:"internal server error"})  
    }
});
router.put('/update-book',authenticationToken,async(req,res)=>{
    try{
        const {url,title,author,price,desc,language}=req.body;
      const {bookid}=req.headers;
      await Book.findByIdAndUpdate(bookid,{
        url,
        title,
        author,
        price,
        desc,
        language
      });
      return res.status(200).json({message:"book updated successfully"});
    }
    catch(error){
        res.status(500).json({message:"internal server error"})  
    }
});
router.delete('/delete-book',authenticationToken,async(req,res)=>{
     try{
       const {bookid}=req.headers;
       await Book.findByIdAndDelete(bookid);
       return res.status(200).json({
        message:"book deleted successfully"
       })
     }
     catch(error){
        res.status(500).json({message:"internal server error"}) 
     }
});
router.get('/get-all-books',async(req,res)=>{
    try{
        const books=await Book.find().sort({createdAt:-1});
        return res.json({status:"success",data:books});

    }
    catch(error){
        res.status(500).json({message:"internal server error"}) 
    }
});
router.get('/get-recent-books',async(req,res)=>{
    try{
       const books=await Book.find().sort({created:-1}).limit(4);
       return res.json({status:"success",data:books})
    }
    catch(error){
        res.status(500).json({message:"internal server error"}) 
    }
});
router.get('/get-book-by-id/:id',async(req,res)=>{
    try{
       const {id}=req.params;
       const book=await book.findById(id);
       return res.json({status:"success",data:book})
    }
    catch(error){
        res.status(500).json({message:"internal server error"}) 
    }
})
module.exports=router;