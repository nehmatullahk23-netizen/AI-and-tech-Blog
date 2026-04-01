import { Link } from 'react-router-dom';
import { toAbsoluteAssetUrl } from '../api/client';

export default function PostCard({ post }) {
  return (
    <article className="post-card">
      {post.image && <img src={toAbsoluteAssetUrl(post.image)} alt={post.title} />}
      <div className="post-body">
        <p className="chip">{post.category?.name || 'General'}</p>
        <h3><Link to={`/post/${post._id}`}>{post.title}</Link></h3>
        <p>{post.content.slice(0, 140)}...</p>
        <div className="tags">{post.tags?.map((tag) => <span key={tag}>#{tag}</span>)}</div>
      </div>
    </article>
  );
}
