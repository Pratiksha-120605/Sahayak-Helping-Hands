const mongoose = require("mongoose");

const donationSchema = new mongoose.Schema(
  {
    volunteer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Volunteer",
      required: true,
    },
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
    },
    amount: {
      type: Number,
      required: [true, "Donation amount is required"],
      min: [1, "Minimum donation amount is ₹1"],
    },
    paymentMethod: {
      type: String,
      enum: ["upi", "credit-card", "netbanking"],
      required: [true, "Payment method is required"],
    },
    status: {
      type: String,
      enum: ["recorded"],
      default: "recorded",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Donation", donationSchema);
