





const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");
const {
  requestSchedule,
  getPendingSchedules,
  approveSchedule,
} = require("../controllers/scheduleController");

router.post("/", auth, requestSchedule);
router.get("/pending", auth, role("admin"), getPendingSchedules);
router.put("/approve/:id", auth, role("admin"), approveSchedule);

module.exports = router;
