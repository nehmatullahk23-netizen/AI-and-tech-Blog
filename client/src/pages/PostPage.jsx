import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import api, { toAbsoluteAssetUrl } from '../api/client';

export default function PostPage() {
  const { id } = useParams();
  const [post, setPost] = useState(null);

  useEffect(() => {
    api.get(`/api/posts/${id}`).then((res) => setPost(res.data));
  }, [id]);

  if (!post) return <div className="container"><p>Loading article...</p></div>;

  return (
    <article className="container article-view">
      <Helmet>
        <title>{post.seoTitle || post.title}</title>
        <meta name="description" content={post.seoDescription || post.content.slice(0, 150)} />
      </Helmet>
      <h1>{post.title}</h1>
      <p className="meta">{new Date(post.createdAt).toLocaleDateString()} · {post.category?.name}</p>
      {post.image && <img src={toAbsoluteAssetUrl(post.image)} alt={post.title} className="hero" />}
      <ReactMarkdown>{post.content}</ReactMarkdown>
    </article>
  );
}
