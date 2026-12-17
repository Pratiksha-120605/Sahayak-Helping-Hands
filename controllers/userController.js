const User = require("../models/User");
const bcrypt = require("bcrypt");
const {
  isNonEmptyString,
  normalizeEmail,
  validateCredentials,
  signAuthToken,
  sendError,
} = require("../utils/authHelpers");

// @desc    User Registration
// @route   POST /api/users/signup
exports.register = async (req, res) => {
  try {
    const {
      fullName,
      email,
      password,
      location,
      phone,
      disabilityType,
      preferredTime,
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

    const normalizedEmail = normalizeEmail(email);

    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return sendError(res, 409, "User already exists");
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({
      fullName: fullName.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      location: isNonEmptyString(location) ? location.trim() : undefined,
      phone: isNonEmptyString(phone) ? phone.trim() : undefined,
      disabilityType: isNonEmptyString(disabilityType)
        ? disabilityType.trim()
        : undefined,
      preferredTime: isNonEmptyString(preferredTime)
        ? preferredTime.trim()
        : undefined,
    });

    await newUser.save();
    return res.status(201).json({ message: "User registered successfully" });
  } catch (err) {
    if (err.code === 11000) {
      return sendError(res, 409, "User already exists");
    }
    if (err.name === "ValidationError") {
      return sendError(res, 400, err.message);
    }
    console.error("User registration error:", err.message);
    return sendError(res, 500, "Server error");
  }
};

// @desc    User Login
// @route   POST /api/users/login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body || {};

    const credError = validateCredentials({ email, password });
    if (credError) {
      return sendError(res, 400, credError);
    }

    const normalizedEmail = normalizeEmail(email);
    const user = await User.findOne({ email: normalizedEmail }).select(
      "+password"
    );
    if (!user) {
      return sendError(res, 401, "Invalid credentials");
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return sendError(res, 401, "Invalid credentials");
    }

    const token = signAuthToken({ id: user._id, role: "user" });
    return res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        location: user.location,
        phone: user.phone,
        disabilityType: user.disabilityType,
        preferredTime: user.preferredTime,
        role: "user",
      },
    });
  } catch (err) {
    console.error("User login error:", err.message);
    return sendError(res, 500, "Server error");
  }
};

// @desc    Get Authenticated User Profile
// @route   GET /api/users/me
// @access  Private (User)
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.auth.id);
    if (!user) {
      return sendError(res, 404, "User not found");
    }

    return res.status(200).json({
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        location: user.location,
        phone: user.phone,
        disabilityType: user.disabilityType,
        preferredTime: user.preferredTime,
        role: "user",
        createdAt: user.createdAt,
      },
    });
  } catch (err) {
    if (err.name === "CastError") {
      return sendError(res, 401, "Invalid token subject");
    }
    console.error("User profile error:", err.message);
    return sendError(res, 500, "Server error");
  }
};

// @desc    Update Authenticated User Profile
// @route   PUT /api/users/me
// @access  Private (User)
exports.updateProfile = async (req, res) => {
  try {
    const { fullName, location, phone, disabilityType, preferredTime } =
      req.body || {};

    if (!isNonEmptyString(fullName)) {
      return sendError(res, 400, "Full name is required");
    }

    const updated = await User.findByIdAndUpdate(
      req.auth.id,
      {
        fullName: fullName.trim(),
        location: isNonEmptyString(location) ? location.trim() : "",
        phone: isNonEmptyString(phone) ? phone.trim() : "",
        disabilityType: isNonEmptyString(disabilityType)
          ? disabilityType.trim()
          : "",
        preferredTime: isNonEmptyString(preferredTime)
          ? preferredTime.trim()
          : "",
      },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return sendError(res, 404, "User not found");
    }

    return res.status(200).json({
      message: "Profile updated successfully",
      user: {
        id: updated._id,
        fullName: updated.fullName,
        email: updated.email,
        location: updated.location,
        phone: updated.phone,
        disabilityType: updated.disabilityType,
        preferredTime: updated.preferredTime,
        role: "user",
        createdAt: updated.createdAt,
      },
    });
  } catch (err) {
    if (err.name === "ValidationError") {
      return sendError(res, 400, err.message);
    }
    console.error("User profile update error:", err.message);
    return sendError(res, 500, "Server error");
  }
};
