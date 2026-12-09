import ProductCard from "./components/ProductCard";
import { products } from "./data/products";

export default function HomePage() {
  return (
    <main className="site-shell">
      <header className="topbar">
        <a className="wordmark" href="/">shipyard<span>®</span></a>
        <span className="topbar-note">A considered collection of everyday goods</span>
        <a className="topbar-link" href="#catalog">THE COLLECTION <span aria-hidden="true">↓</span></a>
      </header>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> BUILT FOR THE IN-BETWEEN</p>
          <h1>Good things<br />go <em>everywhere.</em></h1>
          <p className="hero-description">Useful objects. Thoughtful details. Gear that earns its place in your everyday.</p>
          <a className="hero-cta" href="#catalog">Explore the collection <span aria-hidden="true">↘</span></a>
        </div>
        <div className="hero-art" role="img" aria-label="Abstract illustration of a sun over the sea">
          <div className="hero-sun" /><div className="hero-wave wave-one" /><div className="hero-wave wave-two" />
          <span className="hero-art-note">FIELD NOTES<br />NO. 001 — 2026</span>
          <span className="hero-art-index">EST. FOR THE EVERYDAY</span>
        </div>
        <div className="hero-footer"><span>MADE TO MOVE WITH YOU</span><span>01 — 08 / THE EDIT</span></div>
      </section>
      <section className="catalog-section" id="catalog">
        <div className="section-heading">
          <div><p className="eyebrow">THE SHIPYARD EDIT / 001</p><h2>Find your <em>everyday.</em></h2></div>
          <p className="catalog-count">08 OBJECTS<br />READY TO GO</p>
        </div>
        <div className="product-grid">
          {products.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}
        </div>
      </section>
      <footer className="site-footer">
        <a className="wordmark" href="/">shipyard<span>®</span></a>
        <p>Thoughtful goods for wherever the day takes you.</p>
        <span>© 2026 SHIPYARD STUDIO</span>
      </footer>
    </main>
  );
}
