const User=require("../models/RegistrationModel")
const OtpController=async(req,res)=>{
    const {otp}=req.body
    
    if(!otp){
        return res.status(400).json({
            success:false,
            message:"Enter Otp"
        })
    }
    
    const existing_otp=await User.findOne({otp:otp})
    if(existing_otp.otp!==otp){
        return res.status(400).json({
            success:false,
            message:"Otp is Invalid"
        })
    }else{
       await User.findOneAndUpdate({otp:otp},{otp:"",verify:"verified"})
        return res.status(200).json({
            success:true,
            message:"Verified done"
        })
    }
}
module.exports=OtpController