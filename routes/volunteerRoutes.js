const express = require("express");
const {
  register,
  login,
  getProfile,
  updateProfile,
} = require("../controllers/volunteerController");
const {
  verifyToken,
  authorizeRoles,
} = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/signup", register);
router.post("/login", login);
router.get("/me", verifyToken, authorizeRoles("volunteer"), getProfile);
router.put("/me", verifyToken, authorizeRoles("volunteer"), updateProfile);

module.exports = router;
