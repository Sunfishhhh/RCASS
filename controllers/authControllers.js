
// Controllers/Authcontrollers.js

// TEMPORARY placeholder functions
// These will be replaced later with real logic

//exports.registerUser = async (req, res) => {
//    return res.json({
//        message: "Signup route reached (backend connected ✔)"
//    });
//};

//exports.loginUser = async (req, res) => {
//    return res.json({
  //      message: "Login route reached (backend connected ✔)"
  //  });
//};


//replacing... 

//signup functions

//signup controllers

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/user");
const OTP = require("../models/OTP");
const transporter = require("../config/mailer"); // not used yet (OK)

// Generate 6-digit OTP
const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};


// SIGNUP CONTROLLER

exports.registerUser = async (req, res) => {
  try {
    const { fullName, email, username, password } = req.body;

    // Validation
    if (!fullName || !email || !username || !password) {
      return res.status(400).json({ message: "All fields are required." });
    }

    // Check  username
    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(409).json({ message: "Username already taken." });
    }

    // Role 
    let role = "guest";
    let schoolEmail = null;

    if (email.endsWith("@ncst.edu.ph")) {
      role = "student";
      schoolEmail = email;
    }

    //  password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create
    const newUser = new User({
      fullName,
      email,
      username,
      password: hashedPassword,
      role,
      schoolEmail,
      isEmailVerified: false,
    });

    await newUser.save();

    // Generate OTP
    const otpCode = generateOTP();

    await OTP.create({
      userId: newUser._id,
      code: otpCode,
      expiresAt: new Date(Date.now() + 5 * 60 * 1000),
    });

    //  log OTP 
    console.log("OTP for", email, ":", otpCode);

    return res.status(201).json({
      message: "Signup successful. OTP generated (check console).",
      userId: newUser._id,
    });

  } catch (error) {
    console.error("Signup error:", error);
    res.status(500).json({ message: "Server error during signup." });
  }
};


// LOGIN CONTROLLER

exports.loginUser = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: "All fields are required." });
    }

    const user = await User.findOne({ username });
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials." });
    }

    if (!user.isActive) {
      return res.status(403).json({ message: "Account disabled." });
    }

    if (!user.isEmailVerified) {
      return res.status(403).json({ message: "Verify email first." });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials." });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        username: user.username,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Login failed." });
  }
};





//OTP NEXT









// OTP VERIFICATION

exports.verifyOTP = async (req, res) => {
  try {
    console.log("VERIFY OTP BODY:", req.body);
    const { userId, code } = req.body;

    if (!userId || !code) {
      return res.status(400).json({ message: "User ID and OTP are required." });
    }

    const otpRecord = await OTP.findOne({ userId });

    if (!otpRecord) {
      return res.status(404).json({ message: "OTP not found or already used." });
    }

    if (otpRecord.expiresAt < Date.now()) {
      await OTP.deleteOne({ _id: otpRecord._id });
      return res.status(410).json({ message: "OTP expired." });
    }

    if (otpRecord.code !== code) {
      return res.status(401).json({ message: "Invalid OTP." });
    }

    await User.findByIdAndUpdate(userId, { isEmailVerified: true });
    await OTP.deleteOne({ _id: otpRecord._id });

    return res.status(200).json({
      message: "Email verified successfully. You may now log in.",
    });

  } catch (error) {
    console.error("OTP verification error:", error);
    res.status(500).json({ message: "Server error during OTP verification." });
  }
};
