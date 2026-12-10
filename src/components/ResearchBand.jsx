import { Link } from 'react-router-dom';

const STATS = [
  {
    figure: '66%',
    label: 'chose reusable glass',
    detail: 'of 50 shoppers surveyed preferred reusable glass jars over single-use packaging.',
  },
  {
    figure: '62%',
    label: 'would buy seasonally',
    detail: 'would buy seasonal ingredients all year, keeping a range interesting without breaking the season.',
  },
  {
    figure: '78%',
    label: 'chose Irish ingredients',
    detail: 'picked the identically sized product made with Irish ingredients over the imported one.',
  },
];

export default function ResearchBand() {
  return (
    <section className="research-band" aria-labelledby="research-band-title">
      <div className="shell">
        <div className="research-band__head">
          <div className="research-band__title">
            <p className="micro">03 — The research</p>
            <h2 id="research-band-title" className="display-l">
              The bottle is an argument.
            </h2>
          </div>
          <div className="research-band__link">
            <Link className="link-arrow" to="/research">
              Read the full study →
            </Link>
          </div>
        </div>

        <div className="research-band__stats">
          {STATS.map((stat) => (
            <div className="stat" key={stat.figure}>
              <p className="stat__figure">{stat.figure}</p>
              <p className="stat__label">{stat.label}</p>
              <p className="stat__detail">{stat.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
