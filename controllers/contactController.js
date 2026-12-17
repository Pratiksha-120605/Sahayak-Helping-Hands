const ContactMessage = require("../models/ContactMessage");
const {
  isNonEmptyString,
  normalizeEmail,
  sendError,
} = require("../utils/authHelpers");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// @desc    Submit a contact inquiry
// @route   POST /api/contact
// @access  Public
exports.submitContact = async (req, res) => {
  try {
    const { name, email, location, phone, query } = req.body || {};

    if (
      !isNonEmptyString(name) ||
      !isNonEmptyString(email) ||
      !isNonEmptyString(location) ||
      !isNonEmptyString(query)
    ) {
      return sendError(
        res,
        400,
        "Name, email, location, and message are required"
      );
    }

    const normalizedEmail = normalizeEmail(email);
    if (!EMAIL_REGEX.test(normalizedEmail)) {
      return sendError(res, 400, "Please provide a valid email address");
    }

    const saved = await ContactMessage.create({
      name: name.trim(),
      email: normalizedEmail,
      location: location.trim(),
      phone: isNonEmptyString(phone) ? phone.trim() : undefined,
      query: query.trim(),
    });

    return res.status(201).json({
      message: "Message sent successfully! We will get back to you soon.",
      contact: { id: saved._id, createdAt: saved.createdAt },
    });
  } catch (err) {
    if (err.name === "ValidationError") {
      return sendError(res, 400, err.message);
    }
    console.error("Submit contact error:", err.message);
    return sendError(res, 500, "Server error");
  }
};
