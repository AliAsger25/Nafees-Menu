require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const path = require('path');
const connectDB = require('./config/db');

// Connect to database
connectDB();

const app = express();

// Middleware
app.use(helmet({
  contentSecurityPolicy: false, // For development and simple deployment
}));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Static folder for frontend
app.use(express.static(path.join(__dirname, '../frontend/public')));

const { protect } = require('./middleware/authMiddleware');
const upload = require('./middleware/uploadMiddleware');

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/dishes', require('./routes/dishRoutes'));
app.use('/api/categories', require('./routes/categoryRoutes'));

// Image Upload Route
app.post('/api/upload', protect, upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No file uploaded' });
  }
  res.json({ url: req.file.path });
});

// Health check route
app.get('/health', (req, res) => res.status(200).send('OK'));

// Serve index.html for customer view
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/views/index.html'));
});

// Serve admin.html for dashboard
app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/views/admin.html'));
});

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
