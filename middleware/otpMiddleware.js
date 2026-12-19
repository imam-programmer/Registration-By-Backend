const jwt=require("jsonwebtoken")
const otpMiddleware=async(req,res,next)=>{
const {token}=req.params
if(!token){
    return res.status(400).json({
        success:false,
        message:"Invalid Token"
    })
}

const decoded=jwt.verify(token,"12345",{expiresIn:"1h"})

}
module.exports=otpMiddleware