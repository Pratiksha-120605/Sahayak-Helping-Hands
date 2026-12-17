const jwt = require("jsonwebtoken");
const { sendError } = require("../utils/authHelpers");

/**
 * Verifies a Bearer JWT from the Authorization header and attaches `req.auth`.
 */
const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return sendError(res, 401, "Authentication token is missing");
  }

  const token = authHeader.slice(7).trim();
  if (!token) {
    return sendError(res, 401, "Authentication token is missing");
  }

  const secret = process.env.JWT_SECRET;
  if (!secret) {
    return sendError(res, 500, "Server configuration error");
  }

  try {
    const decoded = jwt.verify(token, secret);
    if (!decoded || !decoded.id || !decoded.role) {
      return sendError(res, 401, "Invalid token payload");
    }
    req.auth = { id: decoded.id, role: decoded.role };
    return next();
  } catch (err) {
    if (err.name === "TokenExpiredError") {
      return sendError(res, 401, "Session expired. Please log in again.");
    }
    return sendError(res, 401, "Invalid or expired token");
  }
};

/**
 * Restricts route access to specific authenticated roles.
 */
const authorizeRoles = (...allowedRoles) => (req, res, next) => {
  if (!req.auth || !allowedRoles.includes(req.auth.role)) {
    return sendError(res, 403, "Access forbidden for this role");
  }
  return next();
};

module.exports = { verifyToken, authorizeRoles };
