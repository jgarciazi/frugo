const ITEMS = [
  'Seasonal pressing',
  'Returnable glass',
  'Four bottles a year',
  'Kildare made',
  'No added sugar',
  'Market only',
];

export default function Marquee() {
  const group = (
    <div className="marquee__group" aria-hidden="true">
      {ITEMS.map((item) => (
        <span className="marquee__item" key={item}>
          {item}
        </span>
      ))}
    </div>
  );

  return (
    <div className="marquee">
      <p className="sr-only">
        Frugo is pressed in season, bottled in returnable glass, and sold at Irish country markets.
      </p>
      <div className="marquee__track">
        {group}
        {group}
      </div>
    </div>
  );
}
