import { memo, useCallback, useMemo, useRef, useState } from 'react';
import { useFetch } from '../hooks/useFetch.js';
import { useRenderCount } from '../hooks/useRenderCount.js';

const API_URL = 'https://jsonplaceholder.typicode.com/posts';

const PostCard = memo(function PostCard({ post, onSelect }) {
  const renderCount = useRenderCount();

  return (
    <article className="post-card">
      <div className="card-meta">
        <span>Post #{post.id}</span>
        <span>renders: {renderCount}</span>
      </div>
      <h3>{post.title}</h3>
      <p>{post.body}</p>
      <button type="button" onClick={() => onSelect(post)}>
        Enfocar titulo
      </button>
    </article>
  );
});

export function PostExplorer() {
  const [query, setQuery] = useState('');
  const [selectedPost, setSelectedPost] = useState(null);
  const titleInputRef = useRef(null);
  const { data: posts, error, loading } = useFetch(API_URL);
  const renderCount = useRenderCount();

  const filteredPosts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
      return posts.slice(0, 8);
    }

    return posts
      .filter((post) =>
        `${post.title} ${post.body}`.toLowerCase().includes(normalizedQuery),
      )
      .slice(0, 8);
  }, [posts, query]);

  const handleSelectPost = useCallback((post) => {
    setSelectedPost(post);
    titleInputRef.current?.focus();
  }, []);

  return (
    <section className="section-panel">
      <div className="section-heading">
        <div>
          <p className="eyebrow">useEffect, useMemo, useCallback, useRef</p>
          <h2>Explorador de posts</h2>
        </div>
        <span className="render-badge">renders: {renderCount}</span>
      </div>

      <div className="toolbar">
        <label htmlFor="search">Filtro pesado memoizado</label>
        <input
          id="search"
          ref={titleInputRef}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Buscar por titulo o contenido"
        />
      </div>

      {selectedPost && (
        <div className="notice">
          Seleccionado: <strong>{selectedPost.title}</strong>
        </div>
      )}

      {loading && <p className="status">Cargando datos con async/await...</p>}
      {error && <p className="status error">{error}</p>}

      <div className="post-grid">
        {filteredPosts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            onSelect={handleSelectPost}
          />
        ))}
      </div>
    </section>
  );
}
