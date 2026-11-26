const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const JWT_SECRET = () => process.env.JWT_SECRET || "campuscare_secret_key_123";

/**
 * Register a new user in MongoDB
 */
const registerUser = async ({ name, email, password, role, department }) => {
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw { status: 400, message: "Email already registered" };
  }

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    role: role === "admin" ? "admin" : "student",
    department: department || "",
  });

  return user;
};

/**
 * Authenticate user by email + password
 */
const loginUser = async ({ email, password }) => {
  const user = await User.findOne({ email });

  if (!user) {
    throw { status: 401, message: "Wrong email or password" };
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw { status: 401, message: "Wrong email or password" };
  }

  return user;
};

/**
 * Generate a JWT token for the given user
 */
const generateToken = (user) => {
  return jwt.sign(
    {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      department: user.department,
    },
    JWT_SECRET(),
    { expiresIn: "3d" }
  );
};

/**
 * Verify JWT token and return decoded payload
 */
const getUserFromToken = (token) => {
  if (!token) return null;
  try {
    return jwt.verify(token, JWT_SECRET());
  } catch (err) {
    return null;
  }
};

/**
 * Format user object for API response
 */
const formatUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  department: user.department,
});

module.exports = {
  registerUser,
  loginUser,
  generateToken,
  getUserFromToken,
  formatUser,
};
