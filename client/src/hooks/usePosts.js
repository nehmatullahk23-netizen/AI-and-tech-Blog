import { useEffect, useState } from 'react';
import api from '../api/client';

export default function usePosts(query) {
  const [data, setData] = useState({ posts: [], page: 1, pages: 1, total: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      const res = await api.get('/api/posts', { params: query });
      setData(res.data);
      setLoading(false);
    };
    fetchPosts();
  }, [query.page, query.search, query.category, query.tag]);

  return { data, loading };
}
