const mongoose = require("mongoose");
const Task = require("../models/Task");

// Create task
const createTask = async (req, res, next) => {
    try {
        const task = await Task.create(req.body);
        res.status(201).json(task);
    } catch (error) {
        next(error);
    }
};

// Get all tasks
const getAllTasks = async (req, res, next) => {
    try {
        const filter = {};

        if (req.query.completed !== undefined) {
            if (!["true", "false"].includes(req.query.completed)) {
                return res.status(400).json({
                    message: "Completed must be true or false"
                });
            }

            filter.isCompleted = req.query.completed === "true";
        }

        const tasks = await Task.find(filter);
        res.status(200).json(tasks);
    } catch (error) {
        next(error);
    }
};

// Get individual task
const getTaskById = async (req, res, next) => {
    try {
        if (!mongoose.isObjectIdOrHexString(req.params.id)) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json(task);
    } catch (error) {
        next(error);
    }
};

// Update task
const updateTask = async (req, res, next) => {
    try {
        if (!mongoose.isObjectIdOrHexString(req.params.id)) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        const fields = ["title", "description", "isCompleted", "dueDate"];

        for (const field of fields) {
            if (req.body[field] !== undefined) {
                task[field] = req.body[field];
            }
        }

        await task.save();

        res.status(200).json(task);
    } catch (error) {
        next(error);
    }
};

// Delete task
const deleteTask = async (req, res, next) => {
    try {
        if (!mongoose.isObjectIdOrHexString(req.params.id)) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task deleted successfully"
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createTask,
    getAllTasks,
    getTaskById,
    updateTask,
    deleteTask
};