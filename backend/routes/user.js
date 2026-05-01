const router=require('express').Router();
const User=require('../models/user')
const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken');
const {authenticationToken}=require('./userAuth')
router.post('/sign-up',async(req,res)=>{
    try{
    const {username,password,email,address}=req.body;
    if(username.length<4){
        return res.status(400).json({message:"username is less than 4"});
    }
    const existinguser=await User.findOne({username:username});
     if(existinguser){
        return res.status(400).json({message:"this user is already present ,please go to login"});
     }
    if(password.length<=5){
        return res.status(400).json({message:"password is greater than 5"});
    }
    const hash=await bcrypt.hash(password,10)
    const newuser=new User({
        email,
        password:hash,
        username,
        address,

    });
    await newuser.save();
    res.status(201).json({ message: "User registered successfully" });

    }
    catch(error){
        res.status(500).json({message:"Internal server error"})
    }
});
//sign-in
router.post('/sign-in',async(req,res)=>{
    try{
        const {username,password}=req.body
        const existinguser=await User.findOne({username});
        if(!existinguser){
            return res.status(400).json({message:"user not signup go to sign up page"});
        }
        await bcrypt.compare(password,existinguser.password,(err,data)=>{
            if(data){
                const authclaims=[{name:existinguser.username},{role:existinguser.role}];
                const token=jwt.sign({authclaims},"bookstore",{expiresIn:"30d"})
                res.status(200).json({id:existinguser._id,role:existinguser.role,token:token});
            }
            else{
                return res.status(400).json({message:"not sign in"});
            }
        });
    }
    catch(error){
        res.status(500).json({message:"Internal server error"})
    }
});
router.get('/get-user-info',authenticationToken,async(req,res)=>{
    try{
    const {id}=req.headers;
    const data=await User.findById(id).select('-password');
    return res.status(200).json(data)
    }
    catch(error){
        res.status(500).json({message:"Internal server error"})
    }
});
router.put('/update-address',authenticationToken,async(req,res)=>{
    try{
    const {id}=req.headers;
    const {address}=req.body;
    await User.findByIdAndUpdate(id,{address:address})
    return res.status(200).json({message:"Address updated successfully"})
}
    catch(error){
       
        res.status(500).json({message:"Internal server error"})
    }
})
module.exports=router;