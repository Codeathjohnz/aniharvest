import { useState } from 'react';
import { Link } from 'react-router-dom';
import { usePageTour } from '../tour/Tour.jsx';

/*
  CSS Showcase: live demos of the three CSS techniques AniHarvest is built with.
  Every demo uses the same rules the rest of the site uses (see styles.css, "CSS showcase").
*/

function Code({ children }) {
  return <pre className="cs-code"><code>{children}</code></pre>;
}

function Demo({ label, hint, children }) {
  return (
    <div className="cs-demo">
      <div className="cs-stage">{children}</div>
      <div className="cs-label"><b>{label}</b>{hint && <small>{hint}</small>}</div>
    </div>
  );
}

export default function CssShowcase() {
  usePageTour('css');
  const [replay, setReplay] = useState(0);
  const [organic, setOrganic] = useState(true);

  return (
    <div className="css-showcase">
      <section className="page-hero">
        <div className="container">
          <h1>🎨 How AniHarvest Uses CSS</h1>
          <p>Live examples of the three CSS techniques behind the site’s look and feel. Hover, click and type to try them.</p>
          <div className="cs-jump">
            <a href="#transitions" onClick={(e) => { e.preventDefault(); document.getElementById('transitions').scrollIntoView({ behavior: 'smooth' }); }}>1 · Transitions</a>
            <a href="#animations" onClick={(e) => { e.preventDefault(); document.getElementById('animations').scrollIntoView({ behavior: 'smooth' }); }}>2 · Animations</a>
            <a href="#pseudo" onClick={(e) => { e.preventDefault(); document.getElementById('pseudo').scrollIntoView({ behavior: 'smooth' }); }}>3 · Pseudo-classes</a>
          </div>
        </div>
      </section>

      <div className="container page-section">
        {/* ---------- 1. TRANSITIONS ---------- */}
        <section id="transitions" className="cs-section">
          <div className="cs-head">
            <span className="cs-num">1</span>
            <div>
              <h2>CSS Transitions</h2>
              <p className="muted">A <b>transition</b> smoothly animates a property between two states, for example when the mouse moves over an element. AniHarvest uses them on buttons, cards, links and switches.</p>
            </div>
          </div>
          <div className="cs-grid">
            <Demo label="Button lift" hint="hover the button">
              <button type="button" className="btn btn-primary cs-t-btn">🧺 Add to Basket</button>
            </Demo>
            <Demo label="Card rise + shadow" hint="hover the card">
              <div className="cs-t-card"><span>🥭</span><b>Carabao Mango</b><small>₱140.00/kg</small></div>
            </Demo>
            <Demo label="Growing underline" hint="hover the link">
              <a href="#transitions" className="cs-t-link" onClick={(e) => e.preventDefault()}>Marketplace</a>
            </Demo>
            <Demo label="Colour fade" hint="hover the chip">
              <span className="cs-t-chip">🌿 Organic</span>
            </Demo>
          </div>
          <Code>{`.btn {
  transition: transform .2s, box-shadow .2s, background .2s;
}
.btn:hover { transform: translateY(-2px); }

.product-card { transition: transform .3s, box-shadow .3s; }
.product-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 24px 50px -18px rgba(31, 81, 48, .35);
}

.nav-links a::after {               /* underline */
  transform: scaleX(0); transform-origin: left;
  transition: transform .3s;
}
.nav-links a:hover::after { transform: scaleX(1); }`}</Code>
        </section>

        {/* ---------- 2. ANIMATIONS ---------- */}
        <section id="animations" className="cs-section">
          <div className="cs-head">
            <span className="cs-num">2</span>
            <div>
              <h2>CSS Animations (@keyframes)</h2>
              <p className="muted">An <b>animation</b> plays a sequence of <code>@keyframes</code> on its own, once or in a loop, without the user doing anything. AniHarvest uses them for the farm scene, loaders, the map pin and page entrances.</p>
            </div>
            <button type="button" className="btn btn-outline btn-sm cs-replay" onClick={() => setReplay((r) => r + 1)}>↻ Replay</button>
          </div>
          <div className="cs-grid" key={replay}>
            <Demo label="sway (loop)" hint="wheat in the wind">
              <span className="cs-a cs-a-sway">🌾</span>
            </Demo>
            <Demo label="spin (loop)" hint="the sun’s rays">
              <span className="cs-a cs-a-spin">☀️</span>
            </Demo>
            <Demo label="bob (loop)" hint="floating icons">
              <span className="cs-a cs-a-bob">🥬</span>
            </Demo>
            <Demo label="drift (loop)" hint="tractor crossing">
              <div className="cs-track"><span className="cs-a-drive">🚜</span></div>
            </Demo>
            <Demo label="popUp (once)" hint="cards appearing">
              <span className="cs-a cs-a-pop">🍓</span>
            </Demo>
            <Demo label="pinDrop (once)" hint="delivery pin">
              <span className="cs-a cs-a-pin">📍</span>
            </Demo>
            <Demo label="shimmer (loop)" hint="loading skeleton">
              <div className="cs-skel"><i /><i /><i /></div>
            </Demo>
            <Demo label="pulse (loop)" hint="help button ring">
              <span className="cs-pulse">?</span>
            </Demo>
          </div>
          <Code>{`@keyframes sway {
  0%, 100% { transform: rotate(-6deg); }
  50%      { transform: rotate(6deg); }
}
.wheat { animation: sway 3.2s ease-in-out infinite; transform-origin: bottom; }

@keyframes spin { to { transform: rotate(360deg); } }
.sun-rays { animation: spin 30s linear infinite; }

@keyframes popUp {
  from { opacity: 0; transform: scale(.6) translateY(20px); }
}
.pop-in { animation: popUp .5s cubic-bezier(.3, 1.4, .5, 1) both; }

@keyframes shimmer { to { background-position: -200% 0; } }
.skeleton-card { animation: shimmer 1.3s infinite; }`}</Code>
        </section>

        {/* ---------- 3. PSEUDO-CLASSES ---------- */}
        <section id="pseudo" className="cs-section">
          <div className="cs-head">
            <span className="cs-num">3</span>
            <div>
              <h2>CSS Pseudo-classes</h2>
              <p className="muted">A <b>pseudo-class</b> styles an element by its <i>state</i> or <i>position</i> (hovered, focused, checked, disabled, first, last…) without extra classes in the HTML.</p>
            </div>
          </div>
          <div className="cs-grid">
            <Demo label=":hover" hint="pointer over it">
              <span className="cs-p-hover">Hover me</span>
            </Demo>
            <Demo label=":focus" hint="click into the box">
              <input className="cs-p-focus" placeholder="Search mangoes…" />
            </Demo>
            <Demo label=":active" hint="press and hold">
              <button type="button" className="cs-p-active">Press me</button>
            </Demo>
            <Demo label=":checked" hint="toggle the switch">
              <label className="switch-row">
                <input type="checkbox" checked={organic} onChange={(e) => setOrganic(e.target.checked)} />
                <span className="switch" /> Organic only
              </label>
            </Demo>
            <Demo label=":disabled" hint="cannot be clicked">
              <button type="button" className="btn btn-primary" disabled>Sold out</button>
            </Demo>
            <Demo label=":nth-child(even)" hint="striped rows">
              <ul className="cs-p-nth"><li>Rice</li><li>Mango</li><li>Eggs</li><li>Garlic</li></ul>
            </Demo>
            <Demo label=":first-child / :last-child" hint="rounded ends">
              <div className="cs-p-ends"><span>Pending</span><span>Shipped</span><span>Delivered</span></div>
            </Demo>
            <Demo label=":not()" hint="all but the active tab">
              <div className="cs-p-not"><span className="active">All</span><span>Fruits</span><span>Rice</span></div>
            </Demo>
          </div>
          <Code>{`.btn:hover          { transform: translateY(-2px); }
input:focus         { border-color: #4c9f5c; box-shadow: 0 0 0 4px rgba(76,159,92,.15); }
.btn:active         { transform: scale(.97); }
.switch-row input:checked + .switch { background: #36844a; }
.btn:disabled       { opacity: .55; cursor: not-allowed; }
tbody tr:nth-child(even) { background: #fbf9f1; }
.tabs button:first-child { border-radius: 999px 0 0 999px; }
.tabs button:not(.active):hover { border-color: #9fd19a; }`}</Code>
        </section>

        <p className="center muted" style={{ marginTop: 32 }}>
          These rules live in <code>client/src/styles.css</code> and are used across the whole site. <Link to="/market">See them in the Marketplace →</Link>
        </p>
      </div>
    </div>
  );
}
