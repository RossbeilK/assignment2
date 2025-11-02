// Contact.js
import mongoose from 'mongoose';
export default mongoose.model('Contact', new mongoose.Schema({
  firstname: { type:String, required:true },
  lastname:  { type:String, required:true },
  email:     { type:String, required:true }
},{timestamps:true}));