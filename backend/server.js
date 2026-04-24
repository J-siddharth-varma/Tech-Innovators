// backend/server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const Member = require('./models/Member');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());
// Make the 'uploads' folder publicly accessible so React can display the images
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// MongoDB Connection
// Make sure MongoDB Compass is running locally, or replace this with your MongoDB Atlas URI
// MongoDB Connection
// Make sure MongoDB Compass is running locally, or replace this with your MongoDB Atlas URI
mongoose.connect('mongodb://127.0.0.1:27017/teamManagement')
  .then(() => console.log("Connected to MongoDB successfully!"))
  .catch(err => console.error("MongoDB connection error:", err));

// Multer Storage Configuration for Image Uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + file.originalname);
    }
});
const upload = multer({ storage: storage });

// ==========================================
// API ENDPOINTS
// ==========================================

// 1. ADD NEW MEMBER (POST /members)

app.post('/members', upload.single('image'), async (req, res) => {
    try {
        // Extract all the new fields from the incoming request body
        const { 
            name, rollNumber, year, degree, 
            aboutProject, hobbies, certificate, 
            internship, aboutAim 
        } = req.body;

        const newMember = new Member({
            name,
            rollNumber,
            year,
            degree,
            aboutProject,
            hobbies,
            certificate,
            internship,
            aboutAim,
            image: req.file.filename
        });
        
        await newMember.save();
        res.status(201).json({ message: "Member added successfully", member: newMember });
    } catch (error) {
        console.error(error); // Helpful for debugging
        res.status(500).json({ error: "Failed to add member" });
    }
});

// 2. GET ALL MEMBERS (GET /members or /api/members)
app.get('/api/members', async (req, res) => {
    try {
        const members = await Member.find();
        res.status(200).json(members);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch members" });
    }
});

// 3. GET SINGLE MEMBER BY ID (GET /members/:id or /api/members/:id)
app.get('/api/members/:id', async (req, res) => {
    try {
        const member = await Member.findById(req.params.id);
        if (!member) return res.status(404).json({ message: "Member not found" });
        res.status(200).json(member);
    } catch (error) {
        res.status(500).json({ error: "Error fetching member details" });
    }
});

// 4. DELETE A MEMBER (DELETE /api/members/:id)
app.delete('/api/members/:id', async (req, res) => {
    try {
        // 1. Find the member first to get the image filename
        const member = await Member.findById(req.params.id);
        if (!member) return res.status(404).json({ message: "Member not found" });

        // 2. Delete the physical image file from the uploads folder
        if (member.image) {
            const imagePath = path.join(__dirname, 'uploads', member.image);
            // Check if the file exists before trying to delete it
            if (fs.existsSync(imagePath)) {
                fs.unlinkSync(imagePath);
            }
        }

        // 3. Delete the member from the MongoDB database
        await Member.findByIdAndDelete(req.params.id);
        
        res.status(200).json({ message: "Member and image deleted successfully" });
    } catch (error) {
        console.error("Error deleting member:", error);
        res.status(500).json({ error: "Failed to delete member" });
    }
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});