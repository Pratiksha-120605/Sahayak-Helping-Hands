const Donation = require("../models/Donation");
const {
  isNonEmptyString,
  normalizeEmail,
  sendError,
} = require("../utils/authHelpers");

const ALLOWED_PAYMENT_METHODS = ["upi", "credit-card", "netbanking"];
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// @desc    Record a volunteer donation
// @route   POST /api/donations
// @access  Private (Volunteer)
exports.createDonation = async (req, res) => {
  try {
    const { name, email, amount, paymentMethod } = req.body || {};

    if (!isNonEmptyString(name)) {
      return sendError(res, 400, "Full name is required");
    }

    const normalizedEmail = normalizeEmail(email);
    if (!normalizedEmail || !EMAIL_REGEX.test(normalizedEmail)) {
      return sendError(res, 400, "Please provide a valid email address");
    }

    const numericAmount = Number(amount);
    if (!Number.isFinite(numericAmount) || numericAmount < 1) {
      return sendError(res, 400, "Minimum donation amount is ₹1");
    }

    if (!ALLOWED_PAYMENT_METHODS.includes(paymentMethod)) {
      return sendError(res, 400, "Please select a valid payment method");
    }

    const donation = await Donation.create({
      volunteer: req.auth.id,
      name: name.trim(),
      email: normalizedEmail,
      amount: numericAmount,
      paymentMethod,
    });

    return res.status(201).json({
      message: "Thank you for your generous donation!",
      donation,
    });
  } catch (err) {
    if (err.name === "ValidationError") {
      return sendError(res, 400, err.message);
    }
    console.error("Create donation error:", err.message);
    return sendError(res, 500, "Server error");
  }
};

// @desc    Get donations made by the authenticated volunteer
// @route   GET /api/donations/my
// @access  Private (Volunteer)
exports.getMyDonations = async (req, res) => {
  try {
    const donations = await Donation.find({ volunteer: req.auth.id }).sort({
      createdAt: -1,
    });
    const totalAmount = donations.reduce((sum, item) => sum + item.amount, 0);

    return res.status(200).json({ donations, totalAmount });
  } catch (err) {
    console.error("Get donations error:", err.message);
    return sendError(res, 500, "Server error");
  }
};
