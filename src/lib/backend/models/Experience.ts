import mongoose, { Schema, Document } from 'mongoose';

export interface IExperience extends Document {
  company: string;
  role: string;
  startDate: string;
  endDate?: string;
  location: string;
  description: string;
  achievements: string[];
  technologies: string[];
  order: number;
}

const ExperienceSchema = new Schema<IExperience>(
  {
    company: { type: String, required: true, trim: true, maxlength: 200 },
    role: { type: String, required: true, trim: true, maxlength: 200 },
    startDate: { type: String, required: true, match: /^\d{4}-\d{2}$/ },
    endDate: { type: String, default: '', match: /^(\d{4}-\d{2})?$/ },
    location: { type: String, required: true, trim: true, maxlength: 200 },
    description: { type: String, default: '', maxlength: 1000 },
    achievements: [{ type: String, maxlength: 500 }],
    technologies: [{ type: String, trim: true, maxlength: 50 }],
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.models.Experience ||
  mongoose.model<IExperience>('Experience', ExperienceSchema);
