const mongoose = require("mongoose");
const HelpRequest = require("../models/HelpRequest");
const {
  isNonEmptyString,
  normalizeEmail,
  sendError,
} = require("../utils/authHelpers");

const ALLOWED_CONTACT_METHODS = ["Email", "Phone", "Either"];
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// @desc    Create a new help request
// @route   POST /api/requests
// @access  Private (User)
exports.createRequest = async (req, res) => {
  try {
    const {
      fullName,
      email,
      phone,
      address,
      disabilityType,
      helpDescription,
      emergencyContact,
      contactMethod,
    } = req.body || {};

    if (
      !isNonEmptyString(fullName) ||
      !isNonEmptyString(email) ||
      !isNonEmptyString(phone) ||
      !isNonEmptyString(address) ||
      !isNonEmptyString(disabilityType) ||
      !isNonEmptyString(helpDescription)
    ) {
      return sendError(
        res,
        400,
        "Full name, email, phone, address, disability type, and description are required"
      );
    }

    const normalizedEmail = normalizeEmail(email);
    if (!EMAIL_REGEX.test(normalizedEmail)) {
      return sendError(res, 400, "Please provide a valid email address");
    }

    const chosenMethod = ALLOWED_CONTACT_METHODS.includes(contactMethod)
      ? contactMethod
      : "Email";

    const helpRequest = await HelpRequest.create({
      user: req.auth.id,
      fullName: fullName.trim(),
      email: normalizedEmail,
      phone: phone.trim(),
      address: address.trim(),
      disabilityType: disabilityType.trim(),
      helpDescription: helpDescription.trim(),
      emergencyContact: isNonEmptyString(emergencyContact)
        ? emergencyContact.trim()
        : undefined,
      contactMethod: chosenMethod,
    });

    return res.status(201).json({
      message: "Help request submitted successfully",
      request: helpRequest,
    });
  } catch (err) {
    if (err.name === "ValidationError") {
      return sendError(res, 400, err.message);
    }
    console.error("Create help request error:", err.message);
    return sendError(res, 500, "Server error");
  }
};

// @desc    Get help requests created by the authenticated user
// @route   GET /api/requests/my
// @access  Private (User)
exports.getMyRequests = async (req, res) => {
  try {
    const requests = await HelpRequest.find({ user: req.auth.id })
      .populate("volunteer", "fullName email helpType availability location")
      .sort({ createdAt: -1 });

    return res.status(200).json({ requests });
  } catch (err) {
    console.error("Get user requests error:", err.message);
    return sendError(res, 500, "Server error");
  }
};

// @desc    Get pending requests and requests assigned to the authenticated volunteer
// @route   GET /api/requests
// @access  Private (Volunteer)
exports.getVolunteerRequests = async (req, res) => {
  try {
    const requests = await HelpRequest.find({
      $or: [{ status: "pending" }, { volunteer: req.auth.id }],
    })
      .populate("volunteer", "fullName email helpType")
      .sort({ createdAt: -1 });

    return res.status(200).json({ requests });
  } catch (err) {
    console.error("Get volunteer requests error:", err.message);
    return sendError(res, 500, "Server error");
  }
};

// @desc    Accept a pending help request
// @route   PATCH /api/requests/:id/accept
// @access  Private (Volunteer)
exports.acceptRequest = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return sendError(res, 400, "Invalid request ID");
    }

    const updated = await HelpRequest.findOneAndUpdate(
      { _id: id, status: "pending" },
      {
        status: "accepted",
        volunteer: req.auth.id,
        acceptedAt: new Date(),
      },
      { new: true }
    ).populate("volunteer", "fullName email helpType");

    if (!updated) {
      const existing = await HelpRequest.findById(id);
      if (!existing) {
        return sendError(res, 404, "Help request not found");
      }
      return sendError(res, 409, "This help request has already been accepted");
    }

    return res.status(200).json({
      message: "Help request accepted successfully",
      request: updated,
    });
  } catch (err) {
    console.error("Accept help request error:", err.message);
    return sendError(res, 500, "Server error");
  }
};

// @desc    Mark an accepted help request as completed
// @route   PATCH /api/requests/:id/complete
// @access  Private (Volunteer)
exports.completeRequest = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return sendError(res, 400, "Invalid request ID");
    }

    const updated = await HelpRequest.findOneAndUpdate(
      { _id: id, volunteer: req.auth.id, status: "accepted" },
      {
        status: "completed",
        completedAt: new Date(),
      },
      { new: true }
    ).populate("volunteer", "fullName email helpType");

    if (!updated) {
      const existing = await HelpRequest.findById(id);
      if (!existing) {
        return sendError(res, 404, "Help request not found");
      }
      if (String(existing.volunteer) !== String(req.auth.id)) {
        return sendError(res, 403, "Only the assigned volunteer can complete this request");
      }
      return sendError(res, 409, "Only accepted requests can be marked completed");
    }

    return res.status(200).json({
      message: "Help request marked as completed",
      request: updated,
    });
  } catch (err) {
    console.error("Complete help request error:", err.message);
    return sendError(res, 500, "Server error");
  }
};
