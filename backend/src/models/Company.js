import mongoose from 'mongoose';


const CompanySchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    industry: { type: String },
    location: { type: String },
    size: { type: Number },
    foundedYear: { type: Number },
    website: { type: String },
    description: { type: String },
  },
  { timestamps: true }
);

export const Company = mongoose.model('Company', CompanySchema);


