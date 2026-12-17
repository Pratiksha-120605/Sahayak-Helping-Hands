const express = require("express");
const {
  createDonation,
  getMyDonations,
} = require("../controllers/donationController");
const {
  verifyToken,
  authorizeRoles,
} = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", verifyToken, authorizeRoles("volunteer"), createDonation);
router.get("/my", verifyToken, authorizeRoles("volunteer"), getMyDonations);

module.exports = router;
