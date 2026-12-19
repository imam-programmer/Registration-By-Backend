const User = require("../models/RegistrationModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const loginController = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "All filds are require",
    });
  }

  const existing_data = await User.findOne({ email: email });
  const passwordCompare = bcrypt.compareSync(password, existing_data.password);
  const token = jwt.sign({
    fullName: existing_data.name,
    email: existing_data.email,
    verify:existing_data.verify
  },"123456789",{expiresIn:"1h"});

  if (existing_data) {
    if (passwordCompare) {
      return res.status(200).json({
        success: true,
        message: "Loged in",
        data: token,
      });
    } else {
      return res.status(400).json({
        success: false,
        message: "Invalide information",
      });
    }
  } else {
    return res.status(400).json({
      success: false,
      message: "Invalide Information",
    });
  }
};
module.exports = loginController;
