const jwt = require("jsonwebtoken");

// middleware to check if user is logged in
const auth = (req, res, next) => {
  try {
    // get token from cookie or from Authorization header
    const token = req.cookies.campuscare_token || req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json({ error: "Please login first" });
    }

    // verify the token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    console.log("Auth middleware error:", err.message);
    return res.status(401).json({ error: "Invalid or expired token" });
  }
};

// middleware to check if user is admin
const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    return res.status(403).json({ error: "Admin access only" });
  }
};

module.exports = { auth, adminOnly };
