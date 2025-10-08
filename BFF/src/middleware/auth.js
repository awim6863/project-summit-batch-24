const jwt = require("jsonwebtoken");

const SECRET_KEY = "mySuperSecretKey12345withminimum256bitsforHS256";

// Validate JWT token
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization']; // Bearer <token>
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) {
    return res.status(401).json({ message: "Missing token" });
  }

  try {
    // Verify token
    const user = jwt.verify(token, SECRET_KEY);

    // Attach user info to request
    req.user = user;

    next(); // pass control to next middleware/route
  } catch (err) {
    console.error("JWT verification failed:", err);
    return res.status(403).json({ message: "Invalid or expired token" });
  }
}

module.exports = authenticateToken;