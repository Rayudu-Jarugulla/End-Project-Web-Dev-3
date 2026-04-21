import './Hero.css'

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <h1 className="hero-title">
          Know what your education loan actually costs
          <span className="hero-title-accent"> before you sign.</span>
        </h1>
        <p className="hero-sub">
          Bank brochures show you an interest rate. They rarely show you the number that matters: how much you will
          repay in total once moratorium interest, processing fees, and the small print pile on. Plug in your offer
          and see the full picture.
        </p>
        <div className="hero-actions">
          <a href="#calculator" className="btn-primary">Run the numbers</a>
          <a href="#hidden-costs" className="btn-ghost">See what banks skip over</a>
        </div>
      </div>
      <div className="hero-art" aria-hidden="true">
        <div className="art-card">
          <div className="art-card-row">
            <span className="art-label">Sticker price</span>
            <span className="art-value art-value-soft">₹ 18,00,000</span>
          </div>
          <div className="art-card-row">
            <span className="art-label">What you actually repay</span>
            <span className="art-value">₹ 27,64,000</span>
          </div>
          <div className="art-bar">
            <div className="art-bar-principal" style={{ width: '65%' }} />
            <div className="art-bar-interest" style={{ width: '35%' }} />
          </div>
          <div className="art-legend">
            <span><i className="dot dot-principal" /> principal</span>
            <span><i className="dot dot-interest" /> interest plus fees</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
