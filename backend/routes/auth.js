const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Signup
router.post('/signup', async (req, res) => {
    try {
        const { name, email, password } = req.body;
        console.log('Signup attempt:', { name, email });
        const user = new User({ name, email, password });
        await user.save();
        console.log('User created successfully');
        res.status(201).send({ message: 'User created successfully' });
    } catch (error) {
        console.error('Signup error:', error.message);
        res.status(400).send({ error: error.message });
    }
});

// Login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        console.log('Login attempt:', email);
        const user = await User.findOne({ email });
        if (!user || !await bcrypt.compare(password, user.password)) {
            console.log('Invalid credentials for:', email);
            return res.status(401).send({ error: 'Invalid login credentials' });
        }
        
        // Update last login
        user.lastLogin = new Date();
        await user.save();

        const token = jwt.sign({ _id: user._id }, process.env.JWT_SECRET || 'secret');
        console.log('Login successful for:', email);
        res.send({ user: { id: user._id, name: user.name, email: user.email }, token });
    } catch (error) {
        console.error('Login error:', error.message);
        res.status(400).send({ error: error.message });
    }
});

module.exports = router;
