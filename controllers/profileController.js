const User = require("../models/User");

// GET profile
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch profile" });
  }
};

// UPDATE profile
exports.updateProfile = async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.user.id,
      { $set: req.body },
      { new: true }
    ).select("-password");

    res.json(updatedUser);
  } catch (err) {
    res.status(500).json({ message: "Failed to update profile" });
  }
};










const User = require("../models/User");

// GET PROFILE
exports.getProfile = async (req, res) => {
  const user = await User.findById(req.user.id)
    .select("-password")
    .populate("favorites");

  res.json(user);
};

// UPDATE PROFILE
exports.updateProfile = async (req, res) => {
  const updated = await User.findByIdAndUpdate(
    req.user.id,
    {
      fullName: req.body.fullName,
      avatar: req.body.avatar,
      about: req.body.about,
    },
    { new: true }
  );

  res.json(updated);
};

// ADD FAVORITE
exports.addFavorite = async (req, res) => {
  await User.findByIdAndUpdate(req.user.id, {
    $addToSet: { favorites: req.params.id },
  });

  res.json({ message: "Added to favorites" });
};

// REMOVE FAVORITE
exports.removeFavorite = async (req, res) => {
  await User.findByIdAndUpdate(req.user.id, {
    $pull: { favorites: req.params.id },
  });

  res.json({ message: "Removed from favorites" });
};

