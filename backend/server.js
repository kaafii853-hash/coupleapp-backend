// server.js - minimal Express API for Couple Photo App
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const authRoutes = require('./routes/auth');
const photoRoutes = require('./routes/photos');
const app = express();
app.use(cors());
app.use(bodyParser.json({ limit: '15mb' }));
app.use('/auth', authRoutes);
app.use('/photos', photoRoutes);
const PORT = process.env.PORT || 4000;
const MONGODB_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/coupleapp';
mongoose.connect(MONGODB_URI).then(()=>{
  console.log('MongoDB connected');
  app.listen(PORT, ()=> console.log('Server running on port', PORT));
}).catch(err=>{ console.error('MongoDB connection error', err); });
