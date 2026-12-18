import mongoose from 'mongoose';

const collegeSchema = new mongoose.Schema({
  sourceId: { type: String, required: true, unique: true, index: true },
  recordType: { type: String, enum: ['college', 'university'], required: true, index: true },
  name: { type: String, required: true, trim: true, index: true },
  category: { type: String, default: '', trim: true },
  district: { type: String, default: '', trim: true, index: true },
  address: { type: String, default: '', trim: true },
  courses: { type: String, default: '' },
  phone: { type: String, default: '', trim: true },
  email: { type: String, default: '', trim: true, lowercase: true },
  annualFee: { type: Number, default: null },
  feeAcademicYear: { type: String, default: '' },
  website: { type: String, default: '', trim: true },
  affiliatedUniversity: { type: String, default: '', trim: true },
  universityWebsite: { type: String, default: '', trim: true },
  feeStatus: { type: String, default: '' },
  recordStatus: { type: String, default: '' },
  sourceNote: { type: String, default: '' }
}, { timestamps: true });

collegeSchema.index({
  name: 'text',
  district: 'text',
  address: 'text',
  courses: 'text',
  affiliatedUniversity: 'text'
});

export default mongoose.model('College', collegeSchema);
