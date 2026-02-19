const Event = require("../models/Event");
const Todo = require("../models/Todo");

// EVENTS
exports.createEvent = async (req, res) => {
  const event = await Event.create({
    ...req.body,
    user: req.user.id,
  });
  res.status(201).json(event);
};

exports.getEvents = async (req, res) => {
  const events = await Event.find({ user: req.user.id });
  res.json(events);
};

// TODOS
exports.createTodo = async (req, res) => {
  const todo = await Todo.create({
    text: req.body.text,
    user: req.user.id,
  });
  res.status(201).json(todo);
};

exports.getTodos = async (req, res) => {
  const todos = await Todo.find({ user: req.user.id });
  res.json(todos);
};

exports.toggleTodo = async (req, res) => {
  const todo = await Todo.findById(req.params.id);
  todo.completed = !todo.completed;
  await todo.save();
  res.json(todo);
};
