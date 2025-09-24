const mongoose = require('mongoose');
const PhotoSchema = new mongoose.Schema({
  userId:{type:mongoose.Schema.Types.ObjectId, ref:'User', required:true},
  name:String,
  data:String,
  note:String,
  year:Number,
  month:Number
}, { timestamps:true });
module.exports = mongoose.model('Photo', PhotoSchema);
