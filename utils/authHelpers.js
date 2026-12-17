const jwt = require("jsonwebtoken");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const isNonEmptyString = (value) =>
  typeof value === "string" && value.trim().length > 0;

const normalizeEmail = (email) =>
  typeof email === "string" ? email.trim().toLowerCase() : "";

/**
 * Validates email and password inputs for authentication endpoints.
 * Returns an error message string when invalid, or null when valid.
 */
const validateCredentials = ({ email, password, minPasswordLength = 0 }) => {
  const normalizedEmail = normalizeEmail(email);
  if (!normalizedEmail || !EMAIL_REGEX.test(normalizedEmail)) {
    return "Please provide a valid email address";
  }

  if (typeof password !== "string" || password.length === 0) {
    return "Password is required";
  }

  if (minPasswordLength > 0 && password.length < minPasswordLength) {
    return `Password must be at least ${minPasswordLength} characters long`;
  }

  return null;
};

/**
 * Signs a short-lived JWT containing the account id and role.
 */
const signAuthToken = ({ id, role }) => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET is not configured");
  }

  return jwt.sign({ id, role }, secret, { expiresIn: "1d" });
};

/**
 * Sends a consistent JSON error payload compatible with both `error` and `message` readers.
 */
const sendError = (res, statusCode, message) =>
  res.status(statusCode).json({ error: message, message });

module.exports = {
  isNonEmptyString,
  normalizeEmail,
  validateCredentials,
  signAuthToken,
  sendError,
};
