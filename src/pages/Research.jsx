import { Link } from 'react-router-dom';
import {
  findings,
  frugoAnswers,
  limitations,
  literature,
  recommendations,
  references,
  researchAim,
  researchFocus,
  researchMeta,
  researchObjectives,
} from '../data/research.js';

export default function Research() {
  return (
    <>
      <section className="shell research-hero" aria-labelledby="research-title">
        <p className="micro">The study behind the bottle</p>
        <h1 id="research-title" className="display-l research-hero__title">
          {researchMeta.title}
        </h1>
        <p className="lede research-hero__lede">{researchMeta.subtitle}</p>

        <div className="research-hero__by">
          <div>
            <span className="micro">Context</span>
            <strong>{researchMeta.context}</strong>
          </div>
          <div>
            <span className="micro">Sample</span>
            <strong>{researchMeta.sample}</strong>
          </div>
          <div>
            <span className="micro">Instrument</span>
            <strong>Online questionnaire</strong>
          </div>
          <div>
            <span className="micro">Presented by</span>
            <strong>
              {researchMeta.authors[0].name}, CEO · {researchMeta.authors[1].name}, contributor
            </strong>
          </div>
        </div>
      </section>

      <section className="shell research-section" aria-labelledby="aim-title">
        <div className="research-section__head">
          <div className="research-section__title">
            <p className="micro">01 — Aim</p>
            <h2 id="aim-title" className="display-m">
              Why we asked.
            </h2>
          </div>
          <div className="research-section__note">
            <p className="lede" style={{ fontSize: '1rem' }}>
              {researchAim}
            </p>
          </div>
        </div>

        <div className="lit-grid">
          <div className="lit">
            <p className="lit__term">Objectives</p>
            <ul className="note-list">
              {researchObjectives.map((objective) => (
                <li key={objective}>{objective}</li>
              ))}
            </ul>
          </div>
          <div className="lit">
            <p className="lit__term">The focus: Country Markets</p>
            <ul className="note-list">
              {researchFocus.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="shell research-section" id="method" aria-labelledby="method-title">
        <div className="research-section__head">
          <div className="research-section__title">
            <p className="micro">02 — Method</p>
            <h2 id="method-title" className="display-m">
              Fifty shoppers, one questionnaire.
            </h2>
          </div>
          <div className="research-section__note">
            <p className="body-sm">
              A single online questionnaire collected {researchMeta.sample.toLowerCase()} through
              multiple-choice questions with room for qualitative answers. Questions covered purchasing,
              pricing, seasonality, disposal habits, sustainability and place of origin.
            </p>
            <p className="body-sm">
              Participation was voluntary and could be withdrawn at any stage. Responses were anonymous,
              held confidentially, used for this study only, and deleted afterwards.
            </p>
          </div>
        </div>

        <div className="lit-grid">
          <div className="lit">
            <p className="lit__term">Limitations, stated plainly</p>
            <ul className="note-list">
              {limitations.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="lit">
            <p className="lit__term">What the numbers can and cannot say</p>
            <p className="lit__body">
              A sample of fifty, weighted towards one county, describes a direction of travel rather than
              a national market. We use it to choose a bottle, not to claim a population. Every figure on
              this page is reported exactly as the study recorded it.
            </p>
            <p className="lit__source">Primary research — {researchMeta.sample}</p>
          </div>
        </div>
      </section>

      <section className="shell research-section" id="findings" aria-labelledby="findings-title">
        <div className="research-section__head">
          <div className="research-section__title">
            <p className="micro">03 — Findings</p>
            <h2 id="findings-title" className="display-m">
              What shoppers actually reward.
            </h2>
          </div>
          <div className="research-section__note">
            <p className="body-sm">
              Price, taste and ingredient quality dominate. Packaging is the least considered factor at
              the point of purchase — which is precisely why it has to be designed well in advance.
            </p>
          </div>
        </div>

        <div className="findings">
          {findings.map((finding) => (
            <article className="finding" key={finding.figure + finding.label}>
              <p className="finding__figure">{finding.figure}</p>
              <p className="finding__label">{finding.label}</p>
              <p className="finding__detail">{finding.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="shell research-section" aria-labelledby="lit-title">
        <div className="research-section__head">
          <div className="research-section__title">
            <p className="micro">04 — Literature</p>
            <h2 id="lit-title" className="display-m">
              The frame: planned obsolescence.
            </h2>
          </div>
          <div className="research-section__note">
            <p className="body-sm">
              If a product is designed to be replaced, its lifespan is a business decision before it is
              an environmental one. Applied to food, the same logic appears as packaging, portioning and
              shelf life.
            </p>
          </div>
        </div>

        <div className="lit-grid">
          {literature.map((entry) => (
            <article className="lit" key={entry.term}>
              <p className="lit__term">{entry.term}</p>
              <p className="lit__body">{entry.body}</p>
              <p className="lit__source">{entry.source}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="shell research-section" id="recommendations" aria-labelledby="reco-title">
        <div className="research-section__head">
          <div className="research-section__title">
            <p className="micro">05 — Recommendations</p>
            <h2 id="reco-title" className="display-m">
              Three changes worth making.
            </h2>
          </div>
          <div className="research-section__note">
            <p className="body-sm">
              Drawn directly from the findings: what the respondents asked for, translated into things a
              producer can actually do at a country market.
            </p>
          </div>
        </div>

        <div className="recos">
          {recommendations.map((reco, i) => (
            <article className="reco" key={reco.title}>
              <span className="micro">0{i + 1}</span>
              <p className="reco__title">{reco.title}</p>
              <p className="reco__body">{reco.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="shell research-section" aria-labelledby="answers-title">
        <div className="research-section__head">
          <div className="research-section__title">
            <p className="micro">06 — Applied</p>
            <h2 id="answers-title" className="display-m">
              How Frugo answers it.
            </h2>
          </div>
          <div className="research-section__note">
            <p className="body-sm">
              Three of the study&rsquo;s conclusions, built into the product rather than printed beside
              it.
            </p>
          </div>
        </div>

        <div className="frugo-answers">
          {frugoAnswers.map((answer) => (
            <article className="answer" key={answer.number}>
              <span className="answer__num">{answer.number}</span>
              <p className="answer__title">{answer.title}</p>
              <p className="answer__body">{answer.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="shell research-section" id="references" aria-labelledby="refs-title">
        <div className="research-section__head">
          <div className="research-section__title">
            <p className="micro">07 — References</p>
            <h2 id="refs-title" className="display-m">
              Sources.
            </h2>
          </div>
          <div className="research-section__note">
            <p className="body-sm">
              Harvard-style, as submitted. Primary questionnaire results are held in the study&rsquo;s
              appendices.
            </p>
          </div>
        </div>

        <ul className="references">
          {references.map((reference) => (
            <li key={reference}>{reference}</li>
          ))}
        </ul>

        <div className="credit-panel" style={{ marginTop: 'clamp(32px, 5vw, 64px)' }}>
          <div>
            <p className="micro">Research and CEO</p>
            <p className="credit-panel__name">Fiona Garcia Cidon</p>
            <p className="credit-panel__detail">
              C23529806 · BA Culinary Arts, TU942/4. Designed the questionnaire, ran the primary
              research and leads Frugo.
            </p>
          </div>
          <div>
            <p className="micro">Contributor</p>
            <p className="credit-panel__name">Juan</p>
            <p className="credit-panel__detail">
              Works under the CEO: product, brand and the build of this website.
            </p>
          </div>
        </div>

        <p style={{ marginTop: 28 }}>
          <Link className="btn btn--primary" to="/">
            Taste the range
          </Link>
        </p>
      </section>
    </>
  );
}
