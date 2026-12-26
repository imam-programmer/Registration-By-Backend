const User = require("../models/RegistrationModel");
const nodemailer = require("nodemailer");
const otpGenerator = require("otp-generator");
const bcrypt = require("bcrypt");
const jwt=require("jsonwebtoken")

const pattern = "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$";

const transporter = nodemailer.createTransport({
  service: "gmail",
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});
const registrationController = async (req, res) => {
  const { name, email, password, confirmPassword, terms } = req.body;
  // this is for emply field errors==================================================
  const errors = {};
  if (!name || !email || !password || !confirmPassword) {
    if (!name) errors.name = "name is required";
    if (!email) errors.email = "email is required";
    if (!password) errors.password = "password is required";
    if (!confirmPassword)
      errors.confirmPassword = "confirmPassword is required";
    return res.status(400).json({
      success: false,
      message: errors,
    });
  }

  // this is for password chacking================================================
  if (password !== confirmPassword) {
    return res.status(400).json({
      success: false,
      message: "password and confirmpassword should be match",
    });
  }

  // this is for email  chacking============================================
  let result = email.match(pattern);
  if (!result) {
    return res.status(400).json({
      success: false,
      message: "Please give a valid email",
    });
  }
  const existing_Email = await User.findOne({ email: email });
  if (existing_Email) {
    return res.status(400).json({
      success: false,
      message: "E-mail is exist",
    });
  }
  //  email  chacking done============================================

  // this is for store datas on database==============================
  const otp = otpGenerator.generate(6, {
    upperCaseAlphabets: false,
    specialChars: false,
    lowerCaseAlphabets:false
  });

  

  const hash = bcrypt.hashSync(password, 10);
  const data = new User({
    name: name,
    email: email,
    password: hash,
    terms: terms,
    otp: otp,
  });
  await data.save();

  const token=jwt.sign({
    name:data.name,
    email:data.email,
  },process.env.JWT_REGISTER,{expiresIn:"1d"})


 
  try {
    await transporter.sendMail({
      from: "Md.Imam",
      to: email,
      subject: "Verify your account",
      html: `<h1>Your otp: ${otp}</h1><a href="https://fullstackauth.vercel.app/email-verify/${token}">Verify your Account</a>`, 
    });

     return res.status(201).json({
        success: true,
        accountCreated: true,
        emailSent: true,
        message: "Account created successfully. Please check your email."
    });
    
  } catch (err) {
    console.error("Error while sending mail:", err);
   return res.status(201).json({
        success: true,
        accountCreated: true,
        emailSent: false,
        message: "Account created successfully, but verification email could not be sent. Please try again."
    });
  }
};

module.exports = registrationController;
