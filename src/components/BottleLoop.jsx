import { Link } from 'react-router-dom';
import BottleArt from './BottleArt.jsx';
import FruitOrb from './FruitOrb.jsx';

const STEPS = [
  { n: '01', title: 'Buy it at the market', body: 'Every bottle leaves the stall with a €1 glass deposit on the price.' },
  { n: '02', title: 'Bring the bottle back', body: 'Return it at the next market — any flavour, any week.' },
  { n: '03', title: 'Washed and refilled', body: 'We sterilise and refill in Kildare. The same glass, again and again.' },
];

export default function BottleLoop() {
  return (
    <section className="section shell loop" aria-labelledby="loop-title">
      <div className="loop__intro">
        <p className="micro">02 — The bottle</p>
        <h2 id="loop-title" className="display-l">
          Glass that comes back.
        </h2>
        <p className="lede">
          Two thirds of the shoppers we surveyed said they would rather buy in reusable glass. So the
          bottle is not packaging we hand over — it is the part of the product that lasts longest.
        </p>
        <Link className="link-arrow" to="/research">
          Why we chose it →
        </Link>
      </div>

      <div className="loop__art" data-lens="Returnable glass">
        <div className="loop__orb" aria-hidden="true">
          <FruitOrb variant="apple" accent="#6F8B23" wash="#EAF0D8" pulp="#F4F8E6" />
        </div>
        <BottleArt accent="#6F8B23" name="Orchard Green" className="loop__bottle" />
      </div>

      <ol className="loop__steps">
        {STEPS.map((step) => (
          <li className="loop__step" key={step.n}>
            <b>{step.n}</b>
            <strong>{step.title}</strong>
            <p className="body-sm">{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
