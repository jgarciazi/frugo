import { Link } from 'react-router-dom';
import { researchMeta } from '../data/research.js';

export default function Credits() {
  return (
    <section className="section shell credits" id="team" aria-labelledby="credits-title">
      <div className="credits__intro">
        <p className="micro">04 — Who is behind it</p>
        <h2 id="credits-title" className="display-l">
          One CEO, one contributor, one very small press.
        </h2>
        <p className="lede">
          Frugo was started as a culinary arts project on product lifespan and sustainability, and
          became a stall. {researchMeta.authors[0].name} leads it; {researchMeta.authors[1].name} works
          under her on the brand and the build.
        </p>
        <Link className="link-arrow" to="/research">
          Read the study behind it →
        </Link>
      </div>

      <div className="credits__cards">
        <article className="credit credit--ceo">
          <span className="micro">Chief Executive</span>
          <p className="credit__name">Fiona Garcia Cidon</p>
          <p className="body-sm">
            Founded Frugo and led the primary research into consumer choice and product lifespan at
            Irish country markets. BA Culinary Arts, TU942/4.
          </p>
        </article>

        <article className="credit credit--contrib">
          <span className="micro">Contributor</span>
          <p className="credit__name">Juan</p>
          <p className="body-sm">
            Works under the CEO on brand, product and this website — the range, the bottle return
            scheme and the research write-up.
          </p>
        </article>
      </div>
    </section>
  );
}
