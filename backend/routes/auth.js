const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const JWT_SECRET = process.env.JWT_SECRET || 'change_this_secret';
router.post('/register', async (req,res)=>{
  try{
    const { username, displayName, password } = req.body;
    if(!username||!password) return res.status(400).json({ error:'username & password required' });
    if(await User.findOne({ username })) return res.status(400).json({ error:'username taken' });
    const hash = await bcrypt.hash(password,10);
    const u = new User({ username, displayName, passwordHash:hash });
    await u.save();
    res.json({ ok:true });
  }catch(e){ console.error(e); res.status(500).json({ error:'server error' }); }
});
router.post('/login', async (req,res)=>{
  try{
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if(!user) return res.status(400).json({ error:'invalid credentials' });
    const ok = await bcrypt.compare(password, user.passwordHash);
    if(!ok) return res.status(400).json({ error:'invalid credentials' });
    const token = jwt.sign({ id:user._id, username:user.username }, JWT_SECRET, { expiresIn:'30d' });
    res.json({ token, username:user.username, displayName:user.displayName });
  }catch(e){ console.error(e); res.status(500).json({ error:'server error' }); }
});
module.exports = router;
