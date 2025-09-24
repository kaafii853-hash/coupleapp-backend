const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const Photo = require('../models/Photo');
const JWT_SECRET = process.env.JWT_SECRET || 'change_this_secret';
function auth(req,res,next){
  const a = req.headers.authorization;
  if(!a) return res.status(401).json({ error:'no token' });
  const token = a.split(' ')[1];
  try{ req.user = jwt.verify(token, JWT_SECRET); next(); }catch(e){ return res.status(401).json({ error:'invalid token' }); }
}
router.use(auth);
router.get('/', async (req,res)=>{ const photos = await Photo.find({ userId:req.user.id }).sort({ createdAt:-1 }); res.json(photos); });
router.post('/', async (req,res)=>{ try{ const { name, data, note, year, month } = req.body; if(!data) return res.status(400).json({ error:'no image data' }); const p = new Photo({ userId:req.user.id, name, data, note, year, month }); await p.save(); res.json(p); }catch(e){ console.error(e); res.status(500).json({ error:'server error' }); } });
router.put('/:id', async (req,res)=>{ try{ const { note, year, month } = req.body; const p = await Photo.findOneAndUpdate({ _id:req.params.id, userId:req.user.id }, { note, year, month }, { new:true }); if(!p) return res.status(404).json({ error:'not found' }); res.json(p); }catch(e){ console.error(e); res.status(500).json({ error:'server error' }); } });
router.delete('/:id', async (req,res)=>{ try{ const p = await Photo.findOneAndDelete({ _id:req.params.id, userId:req.user.id }); if(!p) return res.status(404).json({ error:'not found' }); res.json({ ok:true }); }catch(e){ console.error(e); res.status(500).json({ error:'server error' }); } });
module.exports = router;
