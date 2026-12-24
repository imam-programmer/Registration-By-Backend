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
// const port=process.env.PORT || 5000
// app.listen(port, () => {
//   console.log("server in running");
// });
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
mongodbConnection();

const router = express.Router();

router.post("/registration", registrationController);
router.post("/verify-email/:token", otpMiddleware, OtpController);
router.post("/resend-otp", ResendOtpController);
router.post("/login", loginController);
router.post("/forgot-password", ForgotPasswordController);
router.post("/forgot-password/:token", NewPasswordController);
router.get("/profile", verifyToken, ProfileController);

// every API route now starts with /api
app.use("/api", router);

const port = process.env.PORT || 5000;
app.listen(port, () => {
  console.log("server is running");
});