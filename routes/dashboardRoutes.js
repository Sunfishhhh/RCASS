const express = require("express");
const router = express.Router();

const { protect, isAdmin } = require("../middleware/authMiddleware");
const {
  getAdminStats,
  getLatestResearch,
} = require("../controllers/dashboardController");

router.get("/admin/stats", protect, isAdmin, getAdminStats);
router.get("/latest", protect, getLatestResearch);

module.exports = router;


const auth = require("../middleware/authMiddleware");
const { getDashboardData } = require("../controllers/dashboardController");

router.get("/", auth, getDashboardData);

module.exports = router;








router.get("/", auth, dashboard.getDashboard);

module.exports = router;
