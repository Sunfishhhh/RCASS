const User = require("../models/user");
const Research = require("../models/Research");

// ADMIN dashboard stats
exports.getAdminStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalResearch = await Research.countDocuments();
    const pendingResearch = await Research.countDocuments({ isApproved: false });
    const approvedResearch = await Research.countDocuments({ isApproved: true });

    res.json({
      totalUsers,
      totalResearch,
      pendingResearch,
      approvedResearch,
    });
  } catch (error) {
    console.error("Dashboard stats error:", error);
    res.status(500).json({ message: "Failed to load dashboard stats" });
  }
};

// Latest uploads
exports.getLatestResearch = async (req, res) => {
  try {
    const latest = await Research.find({ isApproved: true })
      .sort({ createdAt: -1 })
      .limit(5)
      .populate("uploadedBy", "fullName");

    res.json(latest);
  } catch (error) {
    console.error("Latest research error:", error);
    res.status(500).json({ message: "Failed to load latest research" });
  }
};





const Research = require("../models/Research");
const Schedule = require("../models/Schedule");

exports.getDashboardData = async (req, res) => {
  const recentPosts = await Research.find({ uploader: req.user.id })
    .sort({ createdAt: -1 })
    .limit(5);

  const reminders = await Schedule.find({
    user: req.user.id,
    date: { $gte: new Date() },
  }).sort({ date: 1 });

  res.json({ recentPosts, reminders });
};








const Post = require("../models/post");
const Event = require("../models/event");

exports.getDashboard = async (req, res) => {
  try {
    const userId = req.user.id;

    // Recent forum posts (global)
    const recentPosts = await Post.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .populate("author", "username");

    // Upcoming events (user only)
    const upcomingEvents = await Event.find({
      user: userId,
      startDate: { $gte: new Date() },
    })
      .sort({ startDate: 1 })
      .limit(5);

    res.json({
      recentPosts,
      upcomingEvents,
    });

  } catch (error) {
    res.status(500).json({ message: "Failed to load dashboard" });
  }
};
