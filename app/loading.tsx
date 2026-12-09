export default function Loading() {
  return (
    <main className="site-shell" aria-busy="true" aria-live="polite">
      <header className="topbar">
        <span className="wordmark">shipyard<span>®</span></span>
        <span className="topbar-note">A considered collection of everyday goods</span>
      </header>
      <section className="catalog-section">
        <p className="eyebrow">PREPARING YOUR COLLECTION</p>
        <div className="product-grid loading-grid">
          {Array.from({ length: 8 }, (_, index) => (
            <div className="product-card loading-card" key={index}>
              <div className="loading-art" />
              <div className="loading-line" />
              <div className="loading-line loading-line-short" />
            </div>
          ))}
        </div>
        <p className="loading-message">A moment while we get things ready…</p>
      </section>
    </main>
  );
}
