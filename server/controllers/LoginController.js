const User = require("../models/RegistrationModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "All filds are require",
      });
    }
  
    const existing_data = await User.findOne({ email: email });
    if (!existing_data) {
      return res.status(400).json({
        success: false,
        message: "User not found",
      });
    }

    const passwordCompare = bcrypt.compareSync(
      password,
      existing_data.password,
    );
    if (!passwordCompare) {
      return res.status(400).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    const token = jwt.sign(
      {
        fullName: existing_data.name,
        email: existing_data.email,
        verify: existing_data.verify,
      },
      process.env.JWT_TOKEN,
      { expiresIn: "1d" },
    );

    return res.status(200).json({
      success: true,
      message: "Loged in",
      data: token,
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
module.exports = loginController;
