const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const User = require("../models/RegistrationModel");
const NewPasswordController = async (req, res) => {
  const { token } = req.params;
  const { password, confirmPassword } = req.body;
  if (!token) {
    return res.status(400).json({
      success: false,
      message: "Invalid Token",
    });
  }
  if (!password || !confirmPassword) {
    return res.status(400).json({
      success: false,
      message: "All fild's are required",
    });
  }
  if (password !== confirmPassword) {
    return res.status(400).json({
      success: false,
      message: "Confirmpassword not match",
    });
  }
  const decoded = jwt.verify(token, process.env.JWT_FORGOTPASSWORD);
  const exist_User = await User.findOne({ email: decoded.email });
  if (!exist_User) {
    return res.status(400).json({
      success: false,
      message: "Invalid User",
    });
  }
  const hash = bcrypt.hashSync(password, 10);
  exist_User.password = hash;
  exist_User.save();

  res.status(201).json({
    success:true,
    message:"Changed Password"
  })
};
module.exports = NewPasswordController;
