import mongoose, { Schema, Document } from 'mongoose';

export interface ISkill extends Document {
  name: string;
  category: 'frontend' | 'backend' | 'database' | 'devops' | 'ai-ml';
  proficiency: 'expert' | 'advanced' | 'intermediate';
  years: number;
  order: number;
}

const SkillSchema = new Schema<ISkill>(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    category: {
      type: String,
      enum: ['frontend', 'backend', 'database', 'devops', 'ai-ml'],
      required: true,
    },
    proficiency: {
      type: String,
      enum: ['expert', 'advanced', 'intermediate'],
      default: 'intermediate',
    },
    years: { type: Number, default: 1, min: 0, max: 50 },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.models.Skill ||
  mongoose.model<ISkill>('Skill', SkillSchema);
