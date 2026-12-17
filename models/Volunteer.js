const mongoose = require("mongoose");

const volunteerSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, "Full name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: 6,
      select: false,
    },
    location: { type: String, trim: true },
    helpType: { type: String, trim: true },
    availability: { type: String, trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Volunteer", volunteerSchema);
