const express = require("express");

const {
  createUser,
  getAllUsers,
  updateUserRole,
  updateUserStatus,
} = require("../controllers/userController");

const {protect, authorizeRoles} = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/", protect, authorizeRoles("admin"), createUser);
router.get("/", protect, authorizeRoles("admin"), getAllUsers);
router.patch("/:id/role", protect, authorizeRoles("admin"), updateUserRole);
router.patch("/:id/status", protect, authorizeRoles("admin"), updateUserStatus);

module.exports = router;
