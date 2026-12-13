import mongoose, { Schema, Document } from 'mongoose';

export interface IProject extends Document {
  title: string;
  description: string;
  longDescription: string;
  image: string;
  tags: string[];
  category: 'fullstack' | 'backend' | 'ai-ml' | 'opensource';
  metrics: { label: string; value: string }[];
  links: { demo?: string; github?: string; caseStudy?: string };
  featured: boolean;
  order: number;
}

const ProjectSchema = new Schema<IProject>(
  {
    title: { type: String, required: true, trim: true, maxlength: 200 },
    description: { type: String, required: true, trim: true, maxlength: 500 },
    longDescription: { type: String, default: '', maxlength: 2000 },
    image: { type: String, default: '', maxlength: 500 },
    tags: [{ type: String, trim: true, maxlength: 50 }],
    category: {
      type: String,
      enum: ['fullstack', 'backend', 'ai-ml', 'opensource'],
      required: true,
    },
    metrics: [
      {
        label: { type: String, required: true, maxlength: 100 },
        value: { type: String, required: true, maxlength: 100 },
      },
    ],
    links: {
      demo: { type: String, default: '', maxlength: 500 },
      github: { type: String, default: '', maxlength: 500 },
      caseStudy: { type: String, default: '', maxlength: 500 },
    },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.models.Project ||
  mongoose.model<IProject>('Project', ProjectSchema);
