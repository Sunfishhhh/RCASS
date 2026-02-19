


const express = require("express");
const router = express.Router();


const {registerUser, loginUser, verifyOTP} = require("../controllers/authControllers");

router.post("/verify-otp", verifyOTP);
router.post("/signup", registerUser);
router.post("/login", loginUser);

module.exports = router;