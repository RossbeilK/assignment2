import mongoose from 'mongoose';
export default mongoose.model('Qualification', new mongoose.Schema({
  title:{type:String,required:true},
  firstname:{type:String,required:true},
  lastname:{type:String,required:true},
  email:{type:String,required:true},
  completion:{type:Date,required:true},
  description:{type:String}
},{timestamps:true}));