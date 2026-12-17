const express = require("express");
const {
  createRequest,
  getMyRequests,
  getVolunteerRequests,
  acceptRequest,
  completeRequest,
} = require("../controllers/requestController");
const {
  verifyToken,
  authorizeRoles,
} = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", verifyToken, authorizeRoles("user"), createRequest);
router.get("/my", verifyToken, authorizeRoles("user"), getMyRequests);
router.get("/", verifyToken, authorizeRoles("volunteer"), getVolunteerRequests);
router.patch("/:id/accept", verifyToken, authorizeRoles("volunteer"), acceptRequest);
router.patch(
  "/:id/complete",
  verifyToken,
  authorizeRoles("volunteer"),
  completeRequest
);

module.exports = router;
