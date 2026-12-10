import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { euro } from '../data/flavors.js';
import { useCart } from '../cart/CartContext.jsx';
import BottleArt from './BottleArt.jsx';

const MARKETS = ['Naas — Saturday', 'Maynooth — Sunday', 'Athy — Saturday'];

export default function CartDrawer() {
  const { lines, count, subtotal, deposits, setQty, remove, clear, isOpen, close } = useCart();
  const [step, setStep] = useState('bag');
  const [form, setForm] = useState({ name: '', email: '', market: MARKETS[0] });
  const [orderRef, setOrderRef] = useState('');
  const closeRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    closeRef.current?.focus();
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) return;
    const timer = setTimeout(() => {
      setStep('bag');
      setOrderRef('');
    }, 400);
    return () => clearTimeout(timer);
  }, [isOpen]);

  const total = subtotal + deposits;
  const canPlace = form.name.trim().length > 1 && /.+@.+\..+/.test(form.email);

  const placeOrder = (event) => {
    event.preventDefault();
    if (!canPlace) return;
    const ref = `FRG-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderRef(ref);
    setStep('done');
    clear();
  };

  return (
    <>
      <div
        className="drawer-backdrop"
        data-open={isOpen}
        onClick={close}
        aria-hidden="true"
      />

      <aside
        className="drawer"
        data-open={isOpen}
        role="dialog"
        aria-modal="true"
        aria-label="Your bag"
        aria-hidden={!isOpen}
      >
        <div className="drawer__head">
          <div>
            <p className="drawer__title">Your bag</p>
            <p className="micro" style={{ marginTop: 2 }}>
              {count} {count === 1 ? 'bottle' : 'bottles'} · glass deposit included
            </p>
          </div>
          <button type="button" className="icon-btn" onClick={close} ref={closeRef} aria-label="Close bag">
            ✕
          </button>
        </div>

        <div className="drawer__body">
          {step === 'bag' && lines.length === 0 && (
            <div className="drawer__empty">
              <p className="display-s">Nothing pressed yet.</p>
              <p className="body-sm">
                Pick a flavour from the range and it will land here. Four bottles, one season at a
                time.
              </p>
              <Link to="/" className="btn btn--primary btn--small" onClick={close}>
                See the range
              </Link>
            </div>
          )}

          {step === 'bag' &&
            lines.map((line) => (
              <div className="line" key={line.slug}>
                <BottleArt accent={line.flavor.accent} name={line.flavor.name} className="line__art" />
                <div>
                  <p className="line__name">{line.flavor.name}</p>
                  <p className="line__meta">
                    {line.flavor.size} · {euro(line.flavor.price)} each
                  </p>
                  <div className="line__row">
                    <div className="qty">
                      <button
                        type="button"
                        onClick={() => setQty(line.slug, line.qty - 1)}
                        aria-label={`Remove one ${line.flavor.name}`}
                      >
                        −
                      </button>
                      <span>{line.qty}</span>
                      <button
                        type="button"
                        onClick={() => setQty(line.slug, line.qty + 1)}
                        aria-label={`Add one ${line.flavor.name}`}
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      className="micro"
                      onClick={() => remove(line.slug)}
                      style={{ background: 'none', border: 0, cursor: 'pointer' }}
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <p className="line__price">{euro(line.total)}</p>
              </div>
            ))}

          {step === 'details' && (
            <form id="checkout-form" onSubmit={placeOrder} style={{ paddingTop: 18 }}>
              <p className="body-sm" style={{ marginBottom: 16 }}>
                Reserve the bottles and collect them at the next market. Nothing is charged now.
              </p>
              <label className="field">
                <span>Name</span>
                <input
                  type="text"
                  value={form.name}
                  onChange={(event) => setForm({ ...form, name: event.target.value })}
                  autoComplete="name"
                  required
                />
              </label>
              <label className="field">
                <span>Email</span>
                <input
                  type="email"
                  value={form.email}
                  onChange={(event) => setForm({ ...form, email: event.target.value })}
                  autoComplete="email"
                  required
                />
              </label>
              <label className="field">
                <span>Collect from</span>
                <select
                  value={form.market}
                  onChange={(event) => setForm({ ...form, market: event.target.value })}
                >
                  {MARKETS.map((market) => (
                    <option key={market} value={market}>
                      {market}
                    </option>
                  ))}
                </select>
              </label>
              <p className="micro">
                €1 per bottle is a refundable glass deposit, returned when the bottle comes back.
              </p>
            </form>
          )}

          {step === 'done' && (
            <div className="confirm">
              <span className="confirm__badge" aria-hidden="true">
                ✓
              </span>
              <p className="display-s">Reserved.</p>
              <p className="body-sm">
                Order {orderRef} is held for {form.name.split(' ')[0] || 'you'} at {form.market}. Pay
                at the stall on collection — no card needed today.
              </p>
              <p className="micro">Bring your bottles back next week for the €1 deposit.</p>
              <button type="button" className="btn btn--primary btn--small" onClick={close}>
                Keep browsing
              </button>
            </div>
          )}
        </div>

        {lines.length > 0 && step !== 'done' && (
          <div className="drawer__foot">
            <div className="steps" style={{ marginBottom: 14 }}>
              <span className="steps__item" data-on={step === 'bag'}>
                1 — Bottles
              </span>
              <span>→</span>
              <span className="steps__item" data-on={step === 'details'}>
                2 — Collection
              </span>
            </div>

            <div className="totals">
              <div className="totals__row">
                <span>Juice</span>
                <span>{euro(subtotal)}</span>
              </div>
              <div className="totals__row">
                <span>Returnable glass deposit ({count} × €1)</span>
                <span>{euro(deposits)}</span>
              </div>
              <div className="totals__row totals__row--grand">
                <span>Total</span>
                <span>{euro(total)}</span>
              </div>
            </div>

            {step === 'bag' ? (
              <button
                type="button"
                className="btn btn--accent"
                style={{ width: '100%', justifyContent: 'center' }}
                onClick={() => setStep('details')}
              >
                Continue to collection
              </button>
            ) : (
              <div style={{ display: 'flex', gap: 10 }}>
                <button
                  type="button"
                  className="btn btn--ghost"
                  onClick={() => setStep('bag')}
                  aria-label="Back to bottles"
                >
                  Back
                </button>
                <button
                  type="submit"
                  form="checkout-form"
                  className="btn btn--accent"
                  style={{ flex: 1, justifyContent: 'center' }}
                  disabled={!canPlace}
                >
                  Reserve for collection
                </button>
              </div>
            )}
          </div>
        )}
      </aside>
    </>
  );
}
