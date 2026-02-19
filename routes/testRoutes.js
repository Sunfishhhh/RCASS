//extra for testing





const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");


router.get(
  "/student-area",
  authMiddleware,
  roleMiddleware("student", "admin"),
  (req, res) => {
    res.json({
      message: "Welcome student!",
      user: req.user,
    });
  }
);


router.get(
  "/admin-area",
  authMiddleware,
  roleMiddleware("admin"),
  (req, res) => {
    res.json({
      message: "Welcome admin!",
      user: req.user,
    });
  }
);


router.get("/public", (req, res) => {
  res.json({ message: "Public content visible to everyone." });
});

module.exports = router;





