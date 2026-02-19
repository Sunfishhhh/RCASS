const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const scheduler = require("../controllers/schedulerController");

// EVENTS
router.post("/events", auth, scheduler.createEvent);
router.get("/events", auth, scheduler.getEvents);

// TODOS
router.post("/todos", auth, scheduler.createTodo);
router.get("/todos", auth, scheduler.getTodos);
router.patch("/todos/:id", auth, scheduler.toggleTodo);

module.exports = router;
