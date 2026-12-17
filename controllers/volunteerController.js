const Volunteer = require("../models/Volunteer");
const HelpRequest = require("../models/HelpRequest");
const bcrypt = require("bcrypt");
const {
  isNonEmptyString,
  normalizeEmail,
  validateCredentials,
  signAuthToken,
  sendError,
} = require("../utils/authHelpers");

// @desc    Volunteer Registration
// @route   POST /api/volunteers/signup
exports.register = async (req, res) => {
  try {
    const {
      fullName,
      email,
      password,
      confirmPassword,
      location,
      helpType,
      availability,
    } = req.body || {};

    if (!isNonEmptyString(fullName)) {
      return sendError(res, 400, "Full name is required");
    }

    const credError = validateCredentials({
      email,
      password,
      minPasswordLength: 6,
    });
    if (credError) {
      return sendError(res, 400, credError);
    }

    if (typeof confirmPassword !== "string" || password !== confirmPassword) {
      return sendError(res, 400, "Passwords do not match");
    }

    const normalizedEmail = normalizeEmail(email);

    const existingVolunteer = await Volunteer.findOne({
      email: normalizedEmail,
    });
    if (existingVolunteer) {
      return sendError(res, 409, "Volunteer already exists");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newVolunteer = new Volunteer({
      fullName: fullName.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      location: isNonEmptyString(location) ? location.trim() : undefined,
      helpType: isNonEmptyString(helpType) ? helpType.trim() : undefined,
      availability: isNonEmptyString(availability)
        ? availability.trim()
        : undefined,
    });

    await newVolunteer.save();
    return res
      .status(201)
      .json({ message: "Volunteer registered successfully" });
  } catch (err) {
    if (err.code === 11000) {
      return sendError(res, 409, "Volunteer already exists");
    }
    if (err.name === "ValidationError") {
      return sendError(res, 400, err.message);
    }
    console.error("Volunteer registration error:", err.message);
    return sendError(res, 500, "Server error");
  }
};

// @desc    Volunteer Login
// @route   POST /api/volunteers/login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body || {};

    const credError = validateCredentials({ email, password });
    if (credError) {
      return sendError(res, 400, credError);
    }

    const normalizedEmail = normalizeEmail(email);
    const volunteer = await Volunteer.findOne({
      email: normalizedEmail,
    }).select("+password");
    if (!volunteer) {
      return sendError(res, 401, "Invalid credentials");
    }

    const isMatch = await bcrypt.compare(password, volunteer.password);
    if (!isMatch) {
      return sendError(res, 401, "Invalid credentials");
    }

    const token = signAuthToken({ id: volunteer._id, role: "volunteer" });

    return res.status(200).json({
      message: "Login successful",
      token,
      volunteer: {
        id: volunteer._id,
        fullName: volunteer.fullName,
        email: volunteer.email,
        location: volunteer.location,
        helpType: volunteer.helpType,
        availability: volunteer.availability,
        role: "volunteer",
      },
    });
  } catch (err) {
    console.error("Volunteer login error:", err.message);
    return sendError(res, 500, "Server error");
  }
};

// @desc    Get Authenticated Volunteer Profile
// @route   GET /api/volunteers/me
// @access  Private (Volunteer)
exports.getProfile = async (req, res) => {
  try {
    const volunteer = await Volunteer.findById(req.auth.id);
    if (!volunteer) {
      return sendError(res, 404, "Volunteer not found");
    }

    const [helpedCount, completedCount] = await Promise.all([
      HelpRequest.countDocuments({
        volunteer: req.auth.id,
        status: { $in: ["accepted", "completed"] },
      }),
      HelpRequest.countDocuments({
        volunteer: req.auth.id,
        status: "completed",
      }),
    ]);

    return res.status(200).json({
      volunteer: {
        id: volunteer._id,
        fullName: volunteer.fullName,
        email: volunteer.email,
        location: volunteer.location,
        helpType: volunteer.helpType,
        availability: volunteer.availability,
        helpedCount,
        completedCount,
        role: "volunteer",
        createdAt: volunteer.createdAt,
      },
    });
  } catch (err) {
    if (err.name === "CastError") {
      return sendError(res, 401, "Invalid token subject");
    }
    console.error("Volunteer profile error:", err.message);
    return sendError(res, 500, "Server error");
  }
};

// @desc    Update Authenticated Volunteer Profile & Availability
// @route   PUT /api/volunteers/me
// @access  Private (Volunteer)
exports.updateProfile = async (req, res) => {
  try {
    const { fullName, location, helpType, availability } = req.body || {};

    if (!isNonEmptyString(fullName)) {
      return sendError(res, 400, "Full name is required");
    }

    const updated = await Volunteer.findByIdAndUpdate(
      req.auth.id,
      {
        fullName: fullName.trim(),
        location: isNonEmptyString(location) ? location.trim() : "",
        helpType: isNonEmptyString(helpType) ? helpType.trim() : "",
        availability: isNonEmptyString(availability) ? availability.trim() : "",
      },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return sendError(res, 404, "Volunteer not found");
    }

    const [helpedCount, completedCount] = await Promise.all([
      HelpRequest.countDocuments({
        volunteer: req.auth.id,
        status: { $in: ["accepted", "completed"] },
      }),
      HelpRequest.countDocuments({
        volunteer: req.auth.id,
        status: "completed",
      }),
    ]);

    return res.status(200).json({
      message: "Volunteer profile updated successfully",
      volunteer: {
        id: updated._id,
        fullName: updated.fullName,
        email: updated.email,
        location: updated.location,
        helpType: updated.helpType,
        availability: updated.availability,
        helpedCount,
        completedCount,
        role: "volunteer",
        createdAt: updated.createdAt,
      },
    });
  } catch (err) {
    if (err.name === "ValidationError") {
      return sendError(res, 400, err.message);
    }
    console.error("Volunteer profile update error:", err.message);
    return sendError(res, 500, "Server error");
  }
};
