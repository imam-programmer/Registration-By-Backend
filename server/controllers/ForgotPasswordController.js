const User = require("../models/RegistrationModel");
const nodemailer = require("nodemailer");
const jwt = require("jsonwebtoken");

const transporter = nodemailer.createTransport({
  service: "gmail",
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});
const ForgotPasswordController = async (req, res) => {
  const { email } = req.body;
  if (!email) {
    res.status(400).json({
      success: false,
      message: "Email is required",
    });
  }
  const existing_User = await User.findOne({
    email: email,
  });
  if (!existing_User) {
    return res.status(400).json({
      success: false,
      message: "Invalid User",
    });
  }

  const token = jwt.sign(
    {
      name: existing_User.name,
      email: existing_User.email,
    },
    process.env.JWT_FORGOTPASSWORD,
    { expiresIn: "1d" },
  );
  try {
    const info = await transporter.sendMail({
      from: "Md.Imam",
      to: email,
      subject: "Reset Password",
      html: `<a href="https://fullstackauth.vercel.app/forgot-password/${token}">Click here for reset password</a>`, // HTML body
    });
    res.status(200).json({
      success:true,
      message:"Check your mail"
    })
  } catch (err) {
    console.error("Error while sending mail:", err);
    res.status(500).json({
      success: false,
      message: "Sorry,Server issue",
    });
  }
};
module.exports = ForgotPasswordController;
