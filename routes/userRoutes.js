const express = require("express");
const {
  register,
  login,
  getProfile,
  updateProfile,
} = require("../controllers/userController");
const {
  verifyToken,
  authorizeRoles,
} = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/signup", register);
router.post("/login", login);
router.get("/me", verifyToken, authorizeRoles("user"), getProfile);
router.put("/me", verifyToken, authorizeRoles("user"), updateProfile);

module.exports = router;
