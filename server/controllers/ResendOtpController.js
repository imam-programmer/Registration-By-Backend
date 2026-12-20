const otpGenerator=require("otp-generator")
const nodemailer = require("nodemailer");
const User=require("../models/RegistrationModel")
const transporter = nodemailer.createTransport({
  service: "gmail",
  port: 587,
  secure: false,
  auth: {
    user: "imamprogrammer09@gmail.com",
    pass: "ipqxwvnngggcxtsh",
  },
});
const ResendOtpController=async(req,res)=>{
    
const otp=otpGenerator.generate(6,{upperCaseAlphabets:false,specialChars:false,lowerCaseAlphabets:false,})



try {
  const info = await transporter.sendMail({
    from: '"Example Team" <team@example.com>', 
    to: "alice@example.com, bob@example.com", 
    subject: "Get OTP for verification", 
    html: `<b>${otp}</b>`, 
  });

 
} catch (err) {
  console.error("Error while sending mail:", err);
}
}

module.exports=ResendOtpController