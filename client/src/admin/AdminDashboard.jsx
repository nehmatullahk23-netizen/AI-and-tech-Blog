import { useEffect, useMemo, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import api, { toAbsoluteAssetUrl } from '../api/client';

const emptyForm = { title: '', content: '', category: '', tags: '', seoTitle: '', seoDescription: '', image: '' };

export default function AdminDashboard() {
  const [posts, setPosts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [newCategory, setNewCategory] = useState('');

  const loadData = async () => {
    const [postRes, catRes] = await Promise.all([
      api.get('/api/posts', { params: { limit: 100 } }),
      api.get('/api/categories')
    ]);
    setPosts(postRes.data.posts);
    setCategories(catRes.data);
  };

  useEffect(() => { loadData(); }, []);

  const uploadImage = async (file) => {
    if (!file) return;
    const fd = new FormData();
    fd.append('image', file);
    const res = await api.post('/api/upload', fd);
    setForm((prev) => ({ ...prev, image: res.data.url }));
  };

  const savePost = async (e) => {
    e.preventDefault();
    const payload = { ...form, tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean) };
    if (editingId) await api.put(`/api/posts/${editingId}`, payload);
    else await api.post('/api/posts', payload);
    setForm(emptyForm);
    setEditingId(null);
    loadData();
  };

  const editPost = (post) => {
    setEditingId(post._id);
    setForm({
      title: post.title,
      content: post.content,
      category: post.category?._id || '',
      tags: (post.tags || []).join(', '),
      seoTitle: post.seoTitle || '',
      seoDescription: post.seoDescription || '',
      image: post.image || ''
    });
  };

  const deletePost = async (id) => {
    await api.delete(`/api/posts/${id}`);
    loadData();
  };

  const createCategory = async () => {
    if (!newCategory.trim()) return;
    await api.post('/api/categories', { name: newCategory.trim() });
    setNewCategory('');
    loadData();
  };

  const removeCategory = async (id) => {
    await api.delete(`/api/categories/${id}`);
    loadData();
  };

  const stats = useMemo(() => {
    const totalTags = new Set(posts.flatMap((p) => p.tags || [])).size;
    return { totalPosts: posts.length, totalCategories: categories.length, totalTags };
  }, [posts, categories]);

  return (
    <section className="container admin-layout">
      <div className="stats stats-3">
        <div><h3>{stats.totalPosts}</h3><p>Total Posts</p></div>
        <div><h3>{stats.totalCategories}</h3><p>Categories</p></div>
        <div><h3>{stats.totalTags}</h3><p>Tags</p></div>
      </div>

      <form className="admin-form" onSubmit={savePost}>
        <h2>{editingId ? 'Edit Post' : 'Create Post'}</h2>
        <input required placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        <select required value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
          <option value="">Select category</option>
          {categories.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
        </select>
        <input placeholder="Tags (comma separated)" value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} />
        <textarea rows="8" placeholder="Markdown content" value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} />
        <input placeholder="SEO title" value={form.seoTitle} onChange={(e) => setForm({ ...form, seoTitle: e.target.value })} />
        <textarea rows="2" placeholder="SEO description" value={form.seoDescription} onChange={(e) => setForm({ ...form, seoDescription: e.target.value })} />
        <input type="file" accept="image/*" onChange={(e) => uploadImage(e.target.files?.[0])} />
        {form.image && <img className="preview-thumb" src={toAbsoluteAssetUrl(form.image)} alt="upload preview" />}
        <button type="submit">{editingId ? 'Update' : 'Publish'} Post</button>
      </form>

      <div className="admin-table">
        <h2>Categories</h2>
        <div className="toolbar">
          <input placeholder="New category" value={newCategory} onChange={(e) => setNewCategory(e.target.value)} />
          <button type="button" onClick={createCategory}>Add</button>
        </div>
        {categories.map((category) => (
          <div className="row" key={category._id}>
            <p>{category.name}</p>
            <button type="button" onClick={() => removeCategory(category._id)}>Delete</button>
          </div>
        ))}
      </div>

      <div className="admin-table full-span">
        <h2>Manage Posts</h2>
        {posts.map((post) => (
          <div key={post._id} className="row">
            <p>{post.title}</p>
            <div>
              <button type="button" onClick={() => editPost(post)}>Edit</button>
              <button type="button" onClick={() => deletePost(post._id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>

      <div className="admin-table full-span markdown-preview">
        <h2>Markdown Preview</h2>
        <ReactMarkdown>{form.content || 'Start typing markdown to preview...'}</ReactMarkdown>
      </div>
    </section>
  );
}
