const User = require("../models/RegistrationModel");

const profileController = async (req, res) => {
  try {
    const user = await User.findOne({ email: req.user.email }).select(
      "name email verify",
    );

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    return res.status(200).json({ success: true, user });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = profileController;