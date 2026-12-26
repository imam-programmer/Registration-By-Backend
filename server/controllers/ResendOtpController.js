const otpGenerator = require("otp-generator");
const nodemailer = require("nodemailer");
const User = require("../models/RegistrationModel");
const jwt = require("jsonwebtoken");
const transporter = nodemailer.createTransport({
  service: "gmail",
  port: 587,
  secure: false,
  auth: {
    user: "imamprogrammer09@gmail.com",
    pass: "ipqxwvnngggcxtsh",
  },
});
const ResendOtpController = async (req, res) => {
  const { token } = req.body;

  if (!token) {
    return res.status(400).json({
      success: false,
      message: "Invalid token",
    });
  }

  const otp = otpGenerator.generate(6, {
    upperCaseAlphabets: false,
    specialChars: false,
    lowerCaseAlphabets: false,
  });
  const decoded = jwt.verify(token, process.env.JWT_REGISTER);
  const exist_Data = await User.findOne({ email: decoded.email });
  if (!exist_Data) {
    return res.status(400).json({
      success: false,
      message: "Invalid token",
    });
  }

  exist_Data.otp = otp;
  exist_Data.save();

  try {
    const info = await transporter.sendMail({
      from: "Md.Imam",
      to: decoded.email,
      subject: "Get OTP for verification",
      html: `<h1>${otp}</h1>`,
    });

    return res.status(201).json({
      success: true,
      emailSent: true,
      message: "Please check your email.",
    });
  } catch (err) {
    console.error("Error while sending mail:", err);
    return res.status(500).json({
      success: false,
      emailSent: false,
      message: "Server Issue",
    });
  }
};

module.exports = ResendOtpController;
