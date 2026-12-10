import { Link } from 'react-router-dom';
import { flavors } from '../data/flavors.js';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer__grid">
        <div className="footer__brand">
          <span className="wordmark" aria-hidden="true">
            Frugo<span className="wordmark__dot" />
          </span>
          <p className="body-sm" style={{ maxWidth: '34ch' }}>
            Cold-pressed juice for Irish country markets. Small batches, seasonal fruit, returnable
            glass.
          </p>
          <p className="micro">
            Kildare, Ireland
            <br />
            hello@frugo.ie
          </p>
        </div>

        <nav className="footer__col" aria-label="The range">
          <p className="micro">The range</p>
          {flavors.map((flavor) => (
            <Link key={flavor.slug} to={`/flavors/${flavor.slug}`}>
              {flavor.name}
            </Link>
          ))}
        </nav>

        <div className="footer__col">
          <p className="micro">Research</p>
          <Link to="/research#findings">Findings</Link>
          <Link to="/research#method">Method</Link>
          <Link to="/research#recommendations">Recommendations</Link>
          <Link to="/research#references">References</Link>
        </div>

        <div className="footer__col">
          <p className="micro">Team</p>
          <span className="body-sm">Fiona Garcia Cidon — CEO</span>
          <span className="body-sm">Juan — Contributor</span>
          <Link to="/#team">About the founders</Link>
        </div>
      </div>

      <p className="footer__mark" aria-hidden="true">
        Frugo
      </p>

      <div className="footer__base">
        <p className="micro">© 2026 Frugo — pressed in Kildare</p>
        <p className="micro">Returnable glass · €1 deposit · 250 ml</p>
        <p className="micro">Fiona Garcia Cidon, CEO · Juan, contributor</p>
      </div>
    </footer>
  );
}
