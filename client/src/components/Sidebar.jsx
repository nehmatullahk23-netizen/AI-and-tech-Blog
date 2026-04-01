export default function Sidebar({ recent, categories, tags, onCategory, onTag }) {
  return (
    <aside className="sidebar">
      <section>
        <h4>Recent Posts</h4>
        {recent.map((post) => <p key={post._id}>{post.title}</p>)}
      </section>
      <section>
        <h4>Categories</h4>
        {categories.map((cat) => <button key={cat._id} onClick={() => onCategory(cat.name)}>{cat.name}</button>)}
      </section>
      <section>
        <h4>Tags</h4>
        <div className="tags">
          {tags.map((tag) => <button key={tag} onClick={() => onTag(tag)}>#{tag}</button>)}
        </div>
      </section>
    </aside>
  );
}
