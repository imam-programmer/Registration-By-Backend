const OtpController=async(req,res)=>{
    const {otp}=req.body
    if(!otp){
        return res.status(400).json({
            success:false,
            message:"Enter Otp"
        })
    }

}
module.exports=OtpController