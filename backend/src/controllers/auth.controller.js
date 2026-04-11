const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const isProd = process.env.NODE_ENV === "production";
async function registerUser(req, res) {
  const { username, email, password, role = "user" } = req.body;
  try {
    const isUserExist = await userModel.findOne({
      $or: [{ username }, { email }],
    });

    if (isUserExist) {
      return res
        .status(400)
        .json({ message: "user alreay exist with this email or username" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await userModel.create({
      username,
      email,
      password: hashedPassword,
      role,
    });

    const token = jwt.sign(
      {
        id: user._id,
        role: user.role,
      },
      process.env.JWT_SECRET,
    );
    res.cookie("token", token, {
      httpOnly: true,
      secure: isProd,
      sameSite: isProd ? "None" : "Lax",
      path: "/",
    });
    res.status(201).json({ message: "user is created successfully", user });
  } catch (error) {
    console.log(error);

    // mongoose validation error
    if (error.name === "ValidationError") {
      return res.status(400).json({
        message: error.message,
      });
    }

    // duplicate key error
    if (error.code === 11000) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    res.status(500).json({
      message: "Something went wrong",
    });
  }
}

async function loginUser(req, res) {
  const { username, email, password } = req.body;
  try {
    const user = await userModel.findOne({
      $or: [{ username }, { email }],
    });
    if (!user) {
      return res.status(400).json({
        message: "user does not exist create one ",
      });
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({
        message: "invalid credentials",
      });
    }
    const token = jwt.sign(
      {
        id: user._id,
        role: user.role,
      },
      process.env.JWT_SECRET,
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: isProd,
      sameSite: isProd ? "none" : "lax",
      path: "/",
    });

    res.status(200).json({ message: "user is logged in successfully", user });
  } catch (error) {
    console.log(error);

    if (error.name === "ValidationError") {
      return res.status(400).json({
        message: error.message,
      });
    }

    res.status(500).json({
      message: "Something went wrong",
    });
  }
}

async function getMe(req, res) {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await userModel.findById(decoded.id).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json({
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    });
  } catch (error) {
    console.log(error);

    res.status(401).json({
      message: "Invalid token",
    });
  }
}
async function logoutUser(req, res) {
  res.clearCookie("token", {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? "None" : "Lax",
    path: "/",
  });

  res.status(200).json({
    message: "logout user successfully",
  });
}
async function updateAddress(req, res) {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const { first, last, phone, street, city, zip } = req.body;

    const user = await userModel
      .findByIdAndUpdate(
        decoded.id,
        {
          address: { first, last, phone, street, city, zip },
        },
        { new: true },
      )
      .select("-password");

    res.status(200).json({
      message: "Address updated successfully",
      user,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Something went wrong",
    });
  }
}
module.exports = { registerUser, loginUser, logoutUser, getMe, updateAddress };
