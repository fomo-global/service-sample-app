"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.router = void 0;
const express_1 = require("express");
const Todo_1 = require("../db/models/Todo");
exports.router = (0, express_1.Router)().post('/todos', async (req, res) => {
    try {
        const { title, description, priority, dueDate } = req.body;
        if (!title) {
            return res.status(400).json({ error: 'Title is required' });
        }
        const todo = await Todo_1.Todo.create({ title, description, priority, dueDate });
        res.status(201).json(todo);
    }
    catch (e) {
        console.error(e);
        res.status(500).json({ error: 'Failed to create todo' });
    }
});
