import asyncHandler from 'express-async-handler';
import slugify from 'slugify';
import Post from '../models/Post.js';
import Category from '../models/Category.js';

export const getPosts = asyncHandler(async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const search = req.query.search || '';
  const category = req.query.category || '';
  const tag = req.query.tag || '';

  const categoryDoc = category ? await Category.findOne({ name: category }) : null;
  const filter = {
    ...(search ? { $or: [{ title: { $regex: search, $options: 'i' } }, { content: { $regex: search, $options: 'i' } }] } : {}),
    ...(categoryDoc ? { category: categoryDoc._id } : {}),
    ...(tag ? { tags: tag } : {})
  };

  const [posts, total] = await Promise.all([
    Post.find(filter).populate('category').sort({ createdAt: -1 }).skip(skip).limit(limit),
    Post.countDocuments(filter)
  ]);

  res.json({ posts, page, pages: Math.ceil(total / limit), total });
});

export const getPost = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id).populate('category');
  if (!post) {
    res.status(404);
    throw new Error('Post not found');
  }
  res.json(post);
});

export const createPost = asyncHandler(async (req, res) => {
  const slug = slugify(req.body.title, { lower: true, strict: true });
  const exists = await Post.findOne({ slug });
  const finalSlug = exists ? `${slug}-${Date.now()}` : slug;
  const post = await Post.create({ ...req.body, slug: finalSlug });
  res.status(201).json(post);
});

export const updatePost = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) {
    res.status(404);
    throw new Error('Post not found');
  }
  if (req.body.title && req.body.title !== post.title) {
    req.body.slug = slugify(req.body.title, { lower: true, strict: true }) + '-' + Date.now();
  }
  Object.assign(post, req.body);
  const updated = await post.save();
  res.json(updated);
});

export const deletePost = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) {
    res.status(404);
    throw new Error('Post not found');
  }
  await post.deleteOne();
  res.json({ message: 'Post deleted' });
});
