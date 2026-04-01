import mongoose from 'mongoose';

const postSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, index: true },
    content: { type: String, required: true },
    image: { type: String },
    tags: [{ type: String, trim: true }],
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
    seoTitle: String,
    seoDescription: String
  },
  { timestamps: true }
);

export default mongoose.model('Post', postSchema);
