const express = require('express');
const router = express.Router();
const User = require('../models/user');
const jwt = require('jsonwebtoken');

// User Signup
router.post('/signup', async (req, res, next) => {
    try {
        const { username, email, password } = req.body;

        const user = new User({ username, email, password });

        await user.save();

        res.status(201).json({
            message: 'User created successfully'
        });
    }
    catch (error) {
        next(error);
    }
});

// User Login
router.post('/login', async (req, res, next) => {
    try {
        const { identifier, password } = req.body;

        const user = await User.findOne({
            $or: [
                { username: identifier },
                { email: identifier }
            ]
        });

        if (!user || !(await user.comparePassword(password))) {
            return res.status(401).json({
                message: 'Invalid credentials'
            });
        }

        const token = jwt.sign(
            {
                id: user._id,
                email: user.email,
                username: user.username
            },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );

        res.json({ token });
    }
    catch (error) {
        next(error);
    }
});

module.exports = router;