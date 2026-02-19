const User = require("../models/User");

// get profile
exports.getProfile = async (req, res) => {
  const user = await User.findById(req.user.id)
    .populate("favorites");

  res.json(user);
};

// update profile
exports.updateProfile = async (req, res) => {
  const { about } = req.body;

  const user = await User.findByIdAndUpdate(
    req.user.id,
    { about },
    { new: true }
  );

  res.json(user);
};

// toggle favorite research
exports.toggleFavorite = async (req, res) => {
  const user = await User.findById(req.user.id);
  const researchId = req.params.id;

  const index = user.favorites.indexOf(researchId);

  if (index === -1) {
    user.favorites.push(researchId);
  } else {
    user.favorites.splice(index, 1);
  }

  await user.save();
  res.json({ favorites: user.favorites });
};
const User = require("../models/User");

// get profile
exports.getProfile = async (req, res) => {
  const user = await User.findById(req.user.id)
    .populate("favorites");

  res.json(user);
};

// update profile
exports.updateProfile = async (req, res) => {
  const { about } = req.body;

  const user = await User.findByIdAndUpdate(
    req.user.id,
    { about },
    { new: true }
  );

  res.json(user);
};

// toggle favorite research
exports.toggleFavorite = async (req, res) => {
  const user = await User.findById(req.user.id);
  const researchId = req.params.id;

  const index = user.favorites.indexOf(researchId);

  if (index === -1) {
    user.favorites.push(researchId);
  } else {
    user.favorites.splice(index, 1);
  }

  await user.save();
  res.json({ favorites: user.favorites });
};
