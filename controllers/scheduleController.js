const Schedule = require("../models/Schedule");

// request schedule
exports.requestSchedule = async (req, res) => {
  const { title, date } = req.body;

  const existing = await Schedule.findOne({
    date,
    status: "approved",
  });

  if (existing) {
    return res
      .status(409)
      .json({ message: "Time slot already taken" });
  }

  const schedule = new Schedule({
    user: req.user.id,
    title,
    date,
  });

  await schedule.save();
  res.status(201).json(schedule);
};

// admin view
exports.getPendingSchedules = async (req, res) => {
  const schedules = await Schedule.find({ status: "pending" })
    .populate("user", "username email");
  res.json(schedules);
};

// approve
exports.approveSchedule = async (req, res) => {
  await Schedule.findByIdAndUpdate(req.params.id, {
    status: "approved",
  });

  res.json({ message: "Schedule approved" });
};
