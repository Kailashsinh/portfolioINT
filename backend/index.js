const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/portfolio';

mongoose.connect(MONGODB_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

const projectSchema = new mongoose.Schema({
  title: String,
  description: String,
  techStack: [String],
  link: String,
  highlights: [String]
});

const Project = mongoose.model('Project', projectSchema);

const initialProjects = [
  {
    title: 'ElectroCare - Electronics Service & Subscription Platform',
    description: 'Built a full-stack MERN application for electronic service request management',
    techStack: ['React', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB'],
    link: 'https://electro-caree.vercel.app',
    highlights: [
      'Integrated authentication (OTP/email), payments, real-time tracking, AI features, and geolocation',
      'Delivered a responsive UI and deployed on Vercel with scalable architecture'
    ]
  },
  {
    title: 'CipherNest - File Encryption Web App',
    description: 'Developed a client-side app for AES-256 file encryption and decryption',
    techStack: ['React', 'JavaScript'],
    link: 'https://cipher-nest.vercel.app/',
    highlights: [
      'Ensured complete data privacy (client-side processing) with a clean and secure UI'
    ]
  },
  {
    title: 'Python Arena - Coding Practice Platform',
    description: 'A platform to practice Python coding skills',
    techStack: ['Python', 'Django'],
    link: 'https://python-arena.vercel.app/',
    highlights: []
  },
  {
    title: 'Decision Graveyard - Expression Platform',
    description: 'Platform to express and log decisions',
    techStack: ['React', 'Node.js'],
    link: 'https://decisions-graveyard.vercel.app/',
    highlights: []
  },
  {
    title: 'Life-as-a-Service - Goal Tracking System',
    description: 'System to track life goals as a service',
    techStack: ['React', 'Express'],
    link: 'https://life-as-a-services.vercel.app/',
    highlights: []
  }
];

app.get('/api/projects', async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      console.log('MongoDB not connected, returning mock data.');
      return res.json(initialProjects);
    }
    
    let projects = await Project.find();
    if (projects.length === 0) {
      projects = await Project.insertMany(initialProjects);
    }
    res.json(projects);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch projects' });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
