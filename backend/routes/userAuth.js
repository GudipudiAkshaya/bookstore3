const jwt=require('jsonwebtoken');
const authenticationToken=(req,res,next)=>{
    const autheaders=req.headers['authorization'];
    const token=autheaders && autheaders.split(' ')[1];
    if(token==null){
        return res.status(401).json({message:"Authentication token is required"});
    }
    jwt.verify(token,"bookstore",(err,decoder)=>{
      if(err){
        return res.status(401).json({message:"token expired"});
      }
      req.user=decoder;
      next()
    })
}
module.exports={authenticationToken}