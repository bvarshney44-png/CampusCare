const authService = require("../services/authService");

/**
 * POST /api/auth/register
 */
const register = async (req, res) => {
  try {
    const { name, email, password, role, department } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: "Please fill all fields" });
    }

    const user = await authService.registerUser({ name, email, password, role, department });
    const token = authService.generateToken(user);

    res.cookie("campuscare_token", token, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.json({
      success: true,
      token,
      user: authService.formatUser(user),
    });
  } catch (err) {
    console.log("Register error:", err.message || err);
    res.status(err.status || 500).json({ error: err.message || "Something went wrong" });
  }
};

/**
 * POST /api/auth/login
 */
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: "Please enter email and password" });
    }

    const user = await authService.loginUser({ email, password });
    const token = authService.generateToken(user);

    res.cookie("campuscare_token", token, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.json({
      success: true,
      token,
      user: authService.formatUser(user),
    });
  } catch (err) {
    console.log("Login error:", err.message || err);
    res.status(err.status || 500).json({ error: err.message || "Something went wrong" });
  }
};

/**
 * GET /api/auth/me
 */
const getMe = (req, res) => {
  try {
    const token = req.cookies?.campuscare_token || req.headers.authorization?.split(" ")[1];
    if (!token) {
      return res.json({ user: null });
    }
    const decoded = authService.getUserFromToken(token);
    res.json({ user: decoded || null });
  } catch (err) {
    res.json({ user: null });
  }
};

/**
 * DELETE /api/auth/me or POST /api/auth/logout
 */
const logout = (req, res) => {
  res.clearCookie("campuscare_token", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
  });
  res.json({ success: true, message: "Logged out" });
};

module.exports = {
  register,
  login,
  getMe,
  logout,
};
