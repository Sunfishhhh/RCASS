const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

const {
  getAdminStats,
  getUsers,
  approveResearch,
  rejectResearch,
  getFlaggedPosts,
} = require("../controllers/adminController");

router.get("/stats", auth, role("admin"), getAdminStats);
router.get("/users", auth, role("admin"), getUsers);
router.put("/research/approve/:id", auth, role("admin"), approveResearch);
router.delete("/research/reject/:id", auth, role("admin"), rejectResearch);
router.get("/forum/flagged", auth, role("admin"), getFlaggedPosts);

module.exports = router;











// Research moderation
router.get("/research/pending", auth, role("admin"), admin.getPendingResearch);
router.put("/research/approve/:id", auth, role("admin"), admin.approveResearch);
router.delete("/research/:id", auth, role("admin"), admin.deleteResearch);

// Forum moderation
router.delete("/forum/:id", auth, role("admin"), admin.deletePost);

module.exports = router;
