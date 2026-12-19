const User=require("../models/RegistrationModel")
const jwt=require("jsonwebtoken")
const otpMiddleware=async(req,res,next)=>{
const {token}=req.params
console.log(token)
if(!token){
    return res.status(400).json({
        success:false,
        message:"Invalid Token"
    })
}

const decoded=jwt.verify(token,"12345")
const existing_data=await User.findOne({email:email})
if(decoded.email!==existing_data.email){
    return res.status(400).json({
        success:false,
        message:"Invalid token"
    })
}else{
    next()

}
console.log(decoded)


}
module.exports=otpMiddleware