import { Link } from 'react-router-dom';
import BottleArt from './BottleArt.jsx';
import FruitOrb from './FruitOrb.jsx';

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__meta micro">
        <span>Est. 2025 — Co. Kildare</span>
        <span>Cold pressed, never heated</span>
      </div>

      <div className="hero__meta hero__meta--right micro">
        <span>Batch 014</span>
        <span>pH 3.4 — 250 ml glass</span>
      </div>

      <div className="hero__art" aria-hidden="true">
        <div className="hero__orb">
          <FruitOrb variant="citrus" accent="#FF4D00" wash="#FFE7DC" pulp="#FFD9C7" />
        </div>
        <div className="hero__bottle">
          <BottleArt accent="#FF4D00" name="Electric Tangerine" />
        </div>
        <span className="hero__drop hero__drop--a" />
        <span className="hero__drop hero__drop--b" />
        <span className="hero__drop hero__drop--c" />
      </div>

      <div className="hero__copy">
        <h1 id="hero-title" className="hero__title display-xl stretch">
          Frugo<span style={{ color: 'var(--accent)' }}>.</span>
        </h1>
        <p className="hero__lede lede">
          Cold-pressed juice made in small batches for Irish country markets. Four bottles across the
          year, pressed in season, poured into glass that comes back.
        </p>
        <div className="hero__cta">
          <a className="btn btn--primary" href="#range">
            Taste the range
          </a>
          <Link className="btn btn--ghost" to="/research">
            Read the research
          </Link>
        </div>
      </div>

      <div className="hero__scroll micro">
        <span>Scroll</span>
        <i aria-hidden="true" />
      </div>
    </section>
  );
}
