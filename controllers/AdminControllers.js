const User = require("../models/user");
const Research = require("../models/Research");

exports.getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const students = await User.countDocuments({ role: "student" });
    const guests = await User.countDocuments({ role: "guest" });
    const admins = await User.countDocuments({ role: "admin" });

    const totalResearch = await Research.countDocuments();
    const pendingResearch = await Research.countDocuments({ status: "pending" });
    const approvedResearch = await Research.countDocuments({ status: "approved" });
    const rejectedResearch = await Research.countDocuments({ status: "rejected" });

    res.json({
      users: {
        total: totalUsers,
        students,
        guests,
        admins,
      },
      research: {
        total: totalResearch,
        pending: pendingResearch,
        approved: approvedResearch,
        rejected: rejectedResearch,
      },
    });

  } catch (error) {
    console.error("Dashboard stats error:", error);
    res.status(500).json({ message: "Server error fetching dashboard stats" });
  }
};






const Research = require("../models/Research");
const Post = require("../models/post");

// pending
exports.getPendingResearch = async (req, res) => {
  const research = await Research.find({ approved: false })
    .populate("uploadedBy", "username");

  res.json(research);
};

// approved
exports.approveResearch = async (req, res) => {
  await Research.findByIdAndUpdate(req.params.id, {
    approved: true,
  });

  res.json({ message: "Research approved" });
};

// deletee (research)
exports.deleteResearch = async (req, res) => {
  await Research.findByIdAndDelete(req.params.id);
  res.json({ message: "Research deleted" });
};

// delete (post)
exports.deletePost = async (req, res) => {
  await Post.findByIdAndDelete(req.params.id);
  res.json({ message: "Post deleted" });
};

