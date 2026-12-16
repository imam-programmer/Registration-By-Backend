require("dotenv").config()
const express = require("express");
var cors = require('cors')
const mongodbConnection=require("./config/mongodbConfigaration");
const loginController = require("./controllers/LoginController");
const registrationController = require("./controllers/RegistrationController");

const app = express();
app.use(express.json());
app.use(cors())
mongodbConnection()


app.post("/registration",registrationController);

app.post("/login",loginController)
const port=process.env.PORT || 5000
app.listen(port, () => {
  console.log("server in running");
});
