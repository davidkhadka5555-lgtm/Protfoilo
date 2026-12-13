import mongoose, { Schema, Document } from 'mongoose';

export interface IPageView extends Document {
  path: string;
  referrer: string;
  userAgent: string;
  ipAddress: string;
  device: 'desktop' | 'tablet' | 'mobile';
}

const PageViewSchema = new Schema<IPageView>(
  {
    path: { type: String, required: true, maxlength: 500 },
    referrer: { type: String, default: '' },
    userAgent: { type: String, default: '' },
    ipAddress: { type: String, default: '' },
    device: {
      type: String,
      enum: ['desktop', 'tablet', 'mobile'],
      default: 'desktop',
    },
  },
  { timestamps: true }
);

PageViewSchema.index({ createdAt: -1 });
PageViewSchema.index({ path: 1, createdAt: -1 });

export default mongoose.models.PageView ||
  mongoose.model<IPageView>('PageView', PageViewSchema);
