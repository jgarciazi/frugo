import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { euro, flavorBySlug, flavors } from '../data/flavors.js';
import BottleArt from '../components/BottleArt.jsx';
import { useCart } from '../cart/CartContext.jsx';

const NODE_POSITIONS = [
  { top: '6%', left: '4%' },
  { top: '26%', right: '4%' },
  { bottom: '24%', left: '5%' },
  { bottom: '7%', right: '7%' },
];

export default function FlavorDetail() {
  const { slug } = useParams();
  const flavor = flavorBySlug(slug);
  const { add } = useCart();
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setQty(1);
  }, [slug]);

  if (!flavor) {
    return (
      <section className="notfound">
        <p className="micro">404</p>
        <h1 className="display-l">That bottle is out of season.</h1>
        <p className="lede">
          We only press four flavours a year, so this one may have come off the stall.
        </p>
        <Link className="btn btn--primary" to="/">
          See the range
        </Link>
      </section>
    );
  }

  const index = flavors.findIndex((f) => f.slug === flavor.slug);
  const next = flavors[(index + 1) % flavors.length];

  return (
    <div style={{ '--accent': flavor.accent, '--wash': flavor.wash }}>
      <section className="shell pdp" aria-labelledby="pdp-title">
        <div className="pdp__crumbs micro">
          <Link to="/">The range</Link>
          <span>/</span>
          <span>{flavor.name}</span>
        </div>

        <div className="pdp__top">
          <div className="pdp__art">
            <svg className="pdp__wires" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <line x1="50" y1="52" x2="14" y2="12" />
              <line x1="50" y1="52" x2="88" y2="32" />
              <line x1="50" y1="52" x2="16" y2="72" />
              <line x1="50" y1="52" x2="84" y2="90" />
            </svg>

            <BottleArt accent={flavor.accent} name={flavor.name} className="pdp__bottle" />

            {flavor.ingredients.map((ingredient, i) => (
              <div className="node" key={ingredient.part} style={NODE_POSITIONS[i]}>
                <span className="node__part">{ingredient.part}</span>
                <span className="node__benefit">
                  {ingredient.share}% · {ingredient.benefit}
                </span>
              </div>
            ))}
          </div>

          <div className="pdp__info">
            <p className="micro">
              {flavor.index} — {flavor.fruit}
            </p>
            <h1 id="pdp-title" className="display-l">
              {flavor.name}
            </h1>
            <p className="lede">{flavor.blurb}</p>

            <div className="pdp__price">
              {euro(flavor.price)}
              <span>{flavor.size} · +€1 glass deposit</span>
            </div>

            <div className="pdp__notes">
              {flavor.notes.map((note) => (
                <span className="chip" key={note}>
                  {note}
                </span>
              ))}
            </div>

            <div className="pdp__add">
              <div className="qty qty--large">
                <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="One fewer bottle">
                  −
                </button>
                <span>{qty}</span>
                <button type="button" onClick={() => setQty((q) => Math.min(12, q + 1))} aria-label="One more bottle">
                  +
                </button>
              </div>
              <button type="button" className="btn btn--primary" onClick={() => add(flavor.slug, qty)}>
                Add to bag — {euro(flavor.price * qty)}
              </button>
            </div>

            <div className="pdp__block">
              <p className="pdp__block-title">Deconstructed</p>
              {flavor.ingredients.map((ingredient) => (
                <div className="ingredient" key={ingredient.part}>
                  <span className="ingredient__name">{ingredient.part}</span>
                  <span className="ingredient__share">{ingredient.share}%</span>
                  <div className="ingredient__bar">
                    <i style={{ '--share': `${ingredient.share}%` }} />
                  </div>
                  <span className="ingredient__benefit">{ingredient.benefit}</span>
                </div>
              ))}
            </div>

            <div className="pdp__block">
              <p className="pdp__block-title">Per 250 ml bottle</p>
              <table className="nutrition">
                <tbody>
                  {flavor.nutrition.map(([label, value]) => (
                    <tr key={label}>
                      <td>{label}</td>
                      <td>{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="pdp__block">
              <p className="pdp__block-title">On the label</p>
              <div className="facts__row">
                <span>Batch</span>
                <span>{flavor.batch}</span>
              </div>
              <div className="facts__row">
                <span>pH</span>
                <span>{flavor.ph}</span>
              </div>
              <div className="facts__row">
                <span>Season</span>
                <span>{flavor.season}</span>
              </div>
              <div className="facts__row">
                <span>Origin</span>
                <span>{flavor.origin}</span>
              </div>
              <div className="facts__row">
                <span>Best with</span>
                <span>{flavor.pair}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="next-flavour">
          <p className="next-flavour__label micro">Next in the range</p>
          <Link className="next-flavour__link" to={`/flavors/${next.slug}`}>
            <span className="next-flavour__name">{next.name}</span>
            <span className="micro">{next.fruit} →</span>
          </Link>
        </div>
      </section>

      <div className="buybar">
        <div className="buybar__left">
          <BottleArt accent={flavor.accent} name={flavor.name} className="buybar__art" />
          <div>
            <p className="buybar__name">{flavor.name}</p>
            <p className="micro">
              {euro(flavor.price)} · {flavor.size}
            </p>
          </div>
        </div>
        <div className="buybar__actions">
          <button type="button" className="btn btn--accent btn--small" onClick={() => add(flavor.slug, qty)}>
            Add to bag
          </button>
        </div>
      </div>
    </div>
  );
}
