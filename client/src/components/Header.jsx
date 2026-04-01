import { Link, useLocation } from 'react-router-dom';

export default function Header() {
  const { pathname } = useLocation();
  return (
    <header className="top-nav">
      <div className="container nav-inner">
        <Link to="/" className="logo">Tech<span>Pulse</span></Link>
        <nav>
          <Link className={pathname === '/' ? 'active' : ''} to="/">Blog</Link>
          <Link className={pathname === '/admin' ? 'active' : ''} to="/admin">Admin</Link>
        </nav>
      </div>
    </header>
  );
}
