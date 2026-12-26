// require("dotenv").config()
// const express = require("express");
// var cors = require('cors')
// const mongodbConnection=require("./config/mongodbConfigaration");
// const loginController = require("./controllers/LoginController");
// const registrationController = require("./controllers/RegistrationController");
// const OtpController = require("./controllers/OtpController");
// const otpMiddleware = require("./middleware/otpMiddleware");
// const ResendOtpController = require("./controllers/ResendOtpController");
// const ForgotPasswordController = require("./controllers/ForgotPasswordController");
// const NewPasswordController = require("./controllers/NewPasswordController");
// const ProfileController = require("./controllers/ProfileController");
// const verifyToken = require("./middleware/verifyToken");

// const app = express();
// const port=process.env.PORT || 5000
// app.use(express.json());
// app.use(cors())
// mongodbConnection()

// app.post("/registration",registrationController);
// app.post("/verify-email/:token",otpMiddleware,OtpController)
// app.post("/resend-otp",ResendOtpController)
// app.post("/login",loginController)
// app.post("/forgot-password",ForgotPasswordController)
// app.post("/forgot-password/:token",NewPasswordController)
// app.get("/profile",verifyToken,ProfileController)

// app.listen(port, () => {
//   console.log("server in running");
// });

// ============

// require("dotenv").config();

// const express = require("express");
// const cors = require("cors");

// const mongodbConnection = require("./config/mongodbConfigaration");

// const loginController = require("./controllers/LoginController");
// const registrationController = require("./controllers/RegistrationController");
// const OtpController = require("./controllers/OtpController");
// const otpMiddleware = require("./middleware/otpMiddleware");
// const ResendOtpController = require("./controllers/ResendOtpController");
// const ForgotPasswordController = require("./controllers/ForgotPasswordController");
// const NewPasswordController = require("./controllers/NewPasswordController");
// const ProfileController = require("./controllers/ProfileController");
// const verifyToken = require("./middleware/verifyToken");

// const app = express();

// app.use(express.json());
// app.use(cors());
// const port=process.env.PORT || 5000
// mongodbConnection().catch((error) => {
//   console.error("Database initialization failed:", error.message);
// });

// app.get("/", (req, res) => {
//   res.send("Authentication API is running!");
// });

// app.post("/registration", registrationController);
// app.post("/verify-email/:token", otpMiddleware, OtpController);
// app.post("/resend-otp", ResendOtpController);
// app.post("/login", loginController);
// app.post("/forgot-password", ForgotPasswordController);
// app.post("/forgot-password/:token", NewPasswordController);
// app.get("/profile", verifyToken, ProfileController);


// if (require.main === module) {
//   app.listen(port, () => {
//     console.log(`Server running on port ${port}`);
//   });
// }

// module.exports = app;
// module.exports = app;


require("dotenv").config();

const express = require("express");
const cors = require("cors");

const mongodbConnection = require("./config/mongodbConfigaration");

const loginController = require("./controllers/LoginController");
const registrationController = require("./controllers/RegistrationController");
const OtpController = require("./controllers/OtpController");
const otpMiddleware = require("./middleware/otpMiddleware");
const ResendOtpController = require("./controllers/ResendOtpController");
const ForgotPasswordController = require("./controllers/ForgotPasswordController");
const NewPasswordController = require("./controllers/NewPasswordController");
const ProfileController = require("./controllers/ProfileController");
const verifyToken = require("./middleware/verifyToken");

const app = express();

app.use(express.json());
app.use(cors());

const port = process.env.PORT || 5000;


app.use(async (req, res, next) => {
  try {
    await mongodbConnection();
    next();
  } catch (error) {
    console.error("Database connection error:", error.message);
    res.status(500).json({ message: "Database connection failed", error: error.message });
  }
});

app.get("/", (req, res) => {
  res.send("Authentication API is running!");
});

app.post("/registration", registrationController);
app.post("/verify-email/:token", otpMiddleware, OtpController);
app.post("/resend-otp", ResendOtpController);
app.post("/login", loginController);
app.post("/forgot-password", ForgotPasswordController);
app.post("/forgot-password/:token", NewPasswordController);
app.get("/profile", verifyToken, ProfileController);

if (require.main === module) {
  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
}

module.exports = app;