const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const userModel = require('../models/user') //user model

// SIGNUP FUNCTION
const userSignup = async (req, res) => {
  try {
    const { email, password } = req.body;


    
//if no email and password was written then it shows this
   if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

// check if user already exists
    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

// hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

// create new user
    const newUser = await new userModel ({
      email,
      password: hashedPassword,
    });

    await newUser.save();

// generate token
    const token = jwt.sign(
      { email: newUser.email, id: newUser._id },
      process.env.SECRET_KEY,
      { expiresIn: "1h" }
    );


//send response
    res.status(201).json({
      message: "User created successfully",
      token,
      user: newUser,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};







// LOGIN FUNCTION
const userLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { email: user.email, id: user._id },
      process.env.SECRET_KEY,
      { expiresIn: "1h" }
    );

    res.status(200).json({
      message: "User logged in successfully",
      token,
      user,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message:"Invalid credentials" });
  }
};









  
module.exports = {userSignup, userLogin}