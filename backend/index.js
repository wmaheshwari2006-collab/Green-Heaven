require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const User = require('./models/user');

const contactRoutes = require('./routes/contact');
const plantRoutes = require('./routes/plants');
const feedbackRoutes = require('./routes/feedback');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/contacts', contactRoutes);
app.use('/api/plants', plantRoutes);
app.use('/api/feedback', feedbackRoutes);

// User Registration
app.post('/api/users/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      });
    }

    const finalEmail = email.trim().toLowerCase();

    const existingUser = await User.findOne({
      email: finalEmail
    });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'Email already registered'
      });
    }

    const user = await User.create({
      name,
      email: finalEmail,
      password
    });

    res.status(201).json({
      success: true,
      user: {
        name: user.name,
        email: user.email
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// User Login
app.post('/api/users/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password required'
      });
    }

    const finalEmail = email.trim().toLowerCase();

    const user = await User.findOne({
      email: finalEmail
    });

    if (!user || user.password !== password) {
      return res.status(400).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    res.json({
      success: true,
      user: {
        name: user.name,
        email: user.email
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Home API
app.get('/', (req, res) => {
  res.send('Green Heaven Backend Running!');
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB Connected Successfully!');

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch(error => {
    console.log('MongoDB Connection Error:', error);
  });

module.exports = app;