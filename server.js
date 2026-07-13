const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 8000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static frontend assets from public directory
app.use(express.static(path.join(__dirname, 'public')));

// Path for storing contact submissions
const SUBMISSIONS_FILE = path.join(__dirname, 'submissions.json');

// Ensure submissions file exists
if (!fs.existsSync(SUBMISSIONS_FILE)) {
    fs.writeFileSync(SUBMISSIONS_FILE, JSON.stringify([], null, 2));
}

// API Endpoint to process Contact / Booking submissions
app.post('/api/contact', (req, res) => {
    try {
        const { name, email, projectType, message } = req.body;

        // Validation
        if (!name || !email || !projectType || !message) {
            return res.status(400).json({
                success: false,
                message: 'All fields (name, email, projectType, message) are required.'
            });
        }

        // Email validation regex
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({
                success: false,
                message: 'Please provide a valid email address.'
            });
        }

        // Create submission record
        const newSubmission = {
            id: Date.now().toString(36) + Math.random().toString(36).substr(2, 5),
            name,
            email,
            projectType,
            message,
            submittedAt: new Date().toISOString()
        };

        // Read existing entries, append new, write back
        const fileContent = fs.readFileSync(SUBMISSIONS_FILE, 'utf8');
        const submissions = JSON.parse(fileContent);
        submissions.push(newSubmission);
        fs.writeFileSync(SUBMISSIONS_FILE, JSON.stringify(submissions, null, 2));

        console.log(`[SUBMISSION] New inquiry from "${name}" <${email}> regarding "${projectType}"`);

        return res.status(200).json({
            success: true,
            message: 'Your inquiry has been successfully received. Pratiksha will contact you shortly.'
        });
    } catch (error) {
        console.error('Error handling submission:', error);
        return res.status(500).json({
            success: false,
            message: 'A server error occurred. Please try again later.'
        });
    }
});

// Fallback to index.html for SPA hash routing support
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start listening
app.listen(PORT, () => {
    console.log(`===================================================`);
    console.log(`   CINEMATIC STUDIO BACKEND SERVER STARTED`);
    console.log(`   URL: http://localhost:${PORT}`);
    console.log(`===================================================`);
});
