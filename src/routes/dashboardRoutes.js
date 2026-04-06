const express = require("express");

const {
  getSummary,
  getCategoryTotals,
  getRecentActivity,
  getMonthlyTrends,
} = require("../controllers/dashboardController");

const { protect, authorizeRoles } = require("../middlewares/authMiddleware");

const router = express.Router();

router.get("/summary", protect, authorizeRoles("analyst", "admin"), getSummary);
router.get("/categories", protect, authorizeRoles("analyst", "admin"), getCategoryTotals);
router.get("/recent", protect, authorizeRoles("analyst", "admin"), getRecentActivity);
router.get("/trends", protect, authorizeRoles("analyst", "admin"), getMonthlyTrends);

module.exports = router;