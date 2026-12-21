import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import logger from "../utils/logger.js";

const authCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
};

// POST - Register user
export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, email, and password are required",
      });
    }

    if (password.length < 6) {
      logger.warn("Registration failed: Invalid password length");
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password: hashedPassword,
      role: "user",
    });

    logger.info("User registered successfully", { userId: user._id });

    return res.status(201).json({
      success: true,
      message: "Registration successful",
    });
  } catch (error) {
    if (error.code === 11000) {
      logger.warn("Registration failed: Duplicate email");
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists",
      });
    }

    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    logger.error("User registration error", { error: error.message });
    return res.status(500).json({
      success: false,
      message: "Unable to register user",
    });
  }
};

// POST - Login user
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    const user = await User.findOne({
      email: email.trim().toLowerCase(),
    }).select("+password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid password",
      });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET || process.env.jwt_secret,
      { expiresIn: "1d" }
    );

    res.cookie("token", token, authCookieOptions);

    return res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    logger.error("User login error", { error: error.message });
    return res.status(500).json({
      success: false,
      message: "Unable to login",
    });
  }
};

// POST - Logout user
export const logoutUser = (req, res) => {
  res.clearCookie("token", authCookieOptions);

  logger.info("User logged out successfully", { userId: req.user?.id });

  return res.status(200).json({
    success: true,
    message: "Logout successful",
  });
};

// GET - User profile
export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    logger.info("User profile fetched successfully", { userId: user._id });

    return res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    logger.error("Error fetching profile", { error: error.message });
    return res.status(500).json({
      success: false,
      message: "Unable to get profile",
    });
  }
};
