import { useEffect, useMemo, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import api from '../api/client';
import usePosts from '../hooks/usePosts';
import PostCard from '../components/PostCard';
import Sidebar from '../components/Sidebar';
import SkeletonCard from '../components/SkeletonCard';

export default function HomePage() {
  const [query, setQuery] = useState({ page: 1, limit: 6, search: '', category: '', tag: '' });
  const [categories, setCategories] = useState([]);
  const { data, loading } = usePosts(query);

  useEffect(() => {
    api.get('/api/categories').then((res) => setCategories(res.data));
  }, []);

  const tags = useMemo(() => [...new Set(data.posts.flatMap((p) => p.tags || []))], [data.posts]);

  return (
    <>
      <Helmet>
        <title>TechPulse | Latest Tech Blogs</title>
        <meta name="description" content="Neon-themed tech insights, dev tutorials, and product breakdowns." />
      </Helmet>
      <section className="container home-layout">
        <div>
          <div className="toolbar">
            <input
              placeholder="Search posts..."
              value={query.search}
              onChange={(e) => setQuery({ ...query, page: 1, search: e.target.value })}
            />
            <button onClick={() => setQuery({ ...query, category: '', tag: '', page: 1 })}>Clear filters</button>
          </div>
          <div className="grid">
            {loading ? Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />) : data.posts.map((post) => <PostCard key={post._id} post={post} />)}
          </div>
          <div className="pager">
            <button disabled={query.page <= 1} onClick={() => setQuery({ ...query, page: query.page - 1 })}>Prev</button>
            <span>Page {data.page} / {data.pages}</span>
            <button disabled={query.page >= data.pages} onClick={() => setQuery({ ...query, page: query.page + 1 })}>Next</button>
          </div>
        </div>
        <Sidebar
          recent={data.posts.slice(0, 5)}
          categories={categories}
          tags={tags}
          onCategory={(name) => setQuery({ ...query, category: name, tag: '', page: 1 })}
          onTag={(tag) => setQuery({ ...query, tag, category: '', page: 1 })}
        />
      </section>
    </>
  );
}
