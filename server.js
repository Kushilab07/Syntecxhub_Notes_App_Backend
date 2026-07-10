const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const User = require('./UserModel');
const { requireAuth, JWT_SECRET } = require('./authMiddleware');
const noteController = require('./noteController');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/syntecxhub_notes_db')
    .then(() => console.log('Connected to Notes DB'))
    .catch(err => console.error(err));

// --- AUTH ROUTES ---
app.post('/api/signup', async (req, res) => {
    try {
        const user = new User(req.body);
        await user.save();
        res.status(201).json({ message: 'User registered' });
    } catch (error) {
        res.status(400).json({ error: 'Signup failed' });
    }
});

app.post('/api/login', async (req, res) => {
    try {
        const user = await User.findOne({ email: req.body.email });
        if (!user || !(await user.comparePassword(req.body.password))) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }
        const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: '1h' });
        res.json({ token });
    } catch (error) {
        res.status(500).json({ error: 'Login failed' });
    }
});

// --- PROTECTED NOTE ROUTES ---
app.post('/api/notes', requireAuth, noteController.createNote);
app.get('/api/notes', requireAuth, noteController.getNotes);
app.get('/api/notes/:id', requireAuth, noteController.getSingleNote);
app.delete('/api/notes/:id', requireAuth, noteController.archiveNote); // Soft Delete

app.listen(3000, () => console.log('Server running on port 3000'));