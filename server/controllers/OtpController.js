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
        existing_otp.verify="verified";
        existing_otp.save()
        return res.status(200).json({
            success:true,
            message:"Verified done"
        })
    }
}
module.exports=OtpController