import { Link } from 'react-router-dom';
import { euro, flavors } from '../data/flavors.js';
import BottleArt from './BottleArt.jsx';
import { useCart } from '../cart/CartContext.jsx';

function FlavorCard({ flavor }) {
  const { add } = useCart();

  return (
    <article
      className="card"
      style={{ '--accent': flavor.accent, '--wash': flavor.wash }}
      data-lens={`pH ${flavor.ph}`}
    >
      <div className="card__head">
        <span className="micro">{flavor.index} — {flavor.size}</span>
        <span className="micro">{flavor.season}</span>
      </div>

      <div className="card__art">
        <BottleArt accent={flavor.accent} name={flavor.name} className="card__bottle" />
        <div className="card__facts" aria-hidden="true">
          {flavor.nutrition.slice(0, 4).map(([label, value]) => (
            <div className="facts__row" key={label}>
              <span>{label}</span>
              <span>{value}</span>
            </div>
          ))}
        </div>
      </div>

      <h3 className="card__name">
        <Link to={`/flavors/${flavor.slug}`} className="card__link">
          {flavor.name}
        </Link>
      </h3>
      <p className="micro" style={{ marginTop: 6 }}>
        {flavor.fruit}
      </p>

      <div className="card__notes">
        {flavor.notes.map((note) => (
          <span className="chip" key={note}>
            {note}
          </span>
        ))}
      </div>

      <div className="card__foot">
        <span className="card__price">{euro(flavor.price)}</span>
        <button
          type="button"
          className="btn btn--small btn--ghost card__add"
          onClick={() => add(flavor.slug)}
        >
          Add to bag
        </button>
      </div>
    </article>
  );
}

export default function FlavorMatrix() {
  return (
    <section className="section shell" id="range" aria-labelledby="range-title">
      <div className="section-head">
        <div className="section-head__title">
          <p className="micro">01 — The range</p>
          <h2 id="range-title" className="display-l">
            Four bottles, one season at a time.
          </h2>
        </div>
        <div className="section-head__aside">
          <p className="lede" style={{ fontSize: '1rem' }}>
            We press what the season gives us and nothing else. When a fruit runs out, the bottle
            comes off the stall until next year.
          </p>
          <span className="micro">Hover a bottle for its numbers</span>
        </div>
      </div>

      <div className="matrix">
        {flavors.map((flavor) => (
          <FlavorCard key={flavor.slug} flavor={flavor} />
        ))}
      </div>
    </section>
  );
}
