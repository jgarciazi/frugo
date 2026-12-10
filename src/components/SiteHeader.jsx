import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { flavors } from '../data/flavors.js';
import { useCart } from '../cart/CartContext.jsx';

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [tint, setTint] = useState(null);
  const { count, open } = useCart();
  const navigate = useNavigate();
  const root = useRef(document.documentElement);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const node = root.current;
    if (tint) {
      node.style.setProperty('--accent', tint.accent);
      node.style.setProperty('--wash', tint.wash);
    } else {
      node.style.removeProperty('--accent');
      node.style.removeProperty('--wash');
    }
  }, [tint]);

  return (
    <header className="site-header" data-scrolled={scrolled}>
      <Link to="/" className="wordmark" aria-label="Frugo home" onMouseEnter={() => setTint(null)}>
        Frugo<span className="wordmark__dot" aria-hidden="true" />
      </Link>

      <nav className="site-nav" aria-label="Main">
        <NavLink to="/" end>
          The range
        </NavLink>
        <NavLink to="/flavors/electric-tangerine">Bottle detail</NavLink>
        <NavLink to="/research">Research</NavLink>
      </nav>

      <div className="header-actions">
        <div className="switcher" role="group" aria-label="Tint the site by flavour">
          <span className="switcher__label">{tint ? tint.short : 'Flavour'}</span>
          {flavors.map((flavor) => (
            <button
              key={flavor.slug}
              type="button"
              className="switcher__dot"
              style={{ background: flavor.accent }}
              aria-label={`Preview the ${flavor.name} flavour`}
              aria-pressed={tint?.slug === flavor.slug}
              onMouseEnter={() => setTint(flavor)}
              onFocus={() => setTint(flavor)}
              onMouseLeave={() => setTint(null)}
              onBlur={() => setTint(null)}
              onClick={() => navigate(`/flavors/${flavor.slug}`)}
            />
          ))}
        </div>

        <button type="button" className="bag-btn" onClick={open} aria-label={`Open bag, ${count} bottles`}>
          Bag
          <span className="bag-btn__count">{count}</span>
        </button>
      </div>
    </header>
  );
}
