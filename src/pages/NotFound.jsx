import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="notfound">
      <p className="micro">404</p>
      <h1 className="display-l">Nothing pressed here.</h1>
      <p className="lede">This page is not on the stall. The range and the research are both a click away.</p>
      <Link className="btn btn--primary" to="/">
        Back to Frugo
      </Link>
    </section>
  );
}
