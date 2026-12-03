const WA = '919999999999'
const ASSETS = '/assets/'
const reviewUrl = 'https://maps.app.goo.gl/1TqPAYr9scKQxD6K6'
const waLink = (message) => `https://wa.me/${WA}?text=${encodeURIComponent(message)}`

function Header() {
  return (
    <header className="site-header">
      <a className="wordmark" href="#home" aria-label="Wild Water Creek home">
        <img src={`${ASSETS}IMG_5044_20261127_220302_0000.png`} alt="" />
        <span>Wild Water <b>Creek</b></span>
      </a>
      <nav aria-label="Main navigation">
        <a href="#camps">The camps</a>
        <a href="#experiences">Experiences</a>
        <a href="#about">Our story</a>
      </nav>
      <a className="header-cta" href={waLink('Hi! I’d like to plan a riverside stay at Wild Water Creek.')}>Plan a stay <span>↗</span></a>
    </header>
  )
}

function App() {
  return (
    <>
      <Header />
      <main>
        <section className="hero" id="home">
          <img className="hero-image" src={`${ASSETS}hero.webp`} alt="The river and forest around Wild Water Creek" />
          <div className="hero-shade" />
          <div className="hero-copy">
            <p className="eyebrow">Two rivers · One wild escape</p>
            <h1>The river<br />has its own <i>rhythm.</i></h1>
            <p className="hero-description">Find your quiet corner of the Kumaon hills. Cast a line, follow a trail, and let the day unfold.</p>
            <div className="hero-actions"><a className="button" href="#camps">Discover the camps <span>↗</span></a><a className="text-link" href="#experiences">Explore experiences</a></div>
          </div>
          <span className="hero-caption">Bhikiyasain · Ramganga valley</span>
        </section>

        <section className="intro" id="about">
          <span className="eyebrow">A place to come back to</span>
          <p>Two intimate riverside camps in Uttarakhand, made for slow mornings, good company and days spent close to the water.</p>
          <span className="intro-rule" />
        </section>

        <section className="camps section" id="camps">
          <div className="section-heading">
            <p className="eyebrow">Choose your river</p>
            <h2>Two camps.<br /><i>Room to breathe.</i></h2>
          </div>
          <div className="camp-grid">
            <a className="camp-card camp-card--large" href={waLink('Hi! Tell me about a stay at Wild Water Creek Bhikiyasain.')}>
              <img src={`${ASSETS}bhik.webp`} alt="Wild Water Creek Bhikiyasain by the river" loading="lazy" />
              <span className="camp-overlay" />
              <span className="camp-details"><small>Almora · Ramganga valley</small><strong>Bhikiyasain</strong><span>Find your quiet bend ↗</span></span>
            </a>
            <a className="camp-card camp-card--offset" href={waLink('Hi! Tell me about a stay at Wild Water Creek Pancheshwar.')}>
              <img src={`${ASSETS}panch.webp`} alt="Wild Water Creek Pancheshwar beside turquoise water" loading="lazy" />
              <span className="camp-overlay" />
              <span className="camp-details"><small>Champawat · Kali–Saryu confluence</small><strong>Pancheshwar</strong><span>Explore the river camp ↗</span></span>
            </a>
          </div>
        </section>

        <section className="experiences section" id="experiences">
          <div>
            <p className="eyebrow">Come for the river</p>
            <h2>Stay for everything<br />around it.</h2>
          </div>
          <div className="experience-list">
            {[
              ['01', 'Golden Mahseer fishing', 'Patient days with local river guides.'],
              ['02', 'Goonch expeditions', 'Big water, experienced guides, unforgettable stories.'],
              ['03', 'Forest walks & birding', 'Follow the hillside trails at your own pace.'],
              ['04', 'Evenings by the fire', 'Local food, good company and the sound of the creek.'],
            ].map(([number, title, copy]) => (
              <a href={waLink(`Hi! I’m interested in ${title.toLowerCase()} at Wild Water Creek.`)} key={number}>
                <span>{number}</span><div><strong>{title}</strong><small>{copy}</small></div><b>↗</b>
              </a>
            ))}
          </div>
        </section>

        <section className="interlude">
          <img src={`${ASSETS}trek.webp`} alt="A trail through the Himalayan foothills" loading="lazy" />
          <div><p className="eyebrow">Go at your own pace</p><h2>More outside.<br /><i>Less hurry.</i></h2><a href={waLink('Hi! Help me plan a relaxed trip to Wild Water Creek.')}>Let’s plan your time away ↗</a></div>
        </section>

        <section className="review-section">
          <p className="eyebrow">Real words · Real adventures</p>
          <h2>A few stories from the river.</h2>
          <article className="review-card">
            <div className="review-top"><span className="review-avatar">M</span><div><strong>Mathys Muller</strong><small>Bhikiyasain · Google review</small></div><span className="stars" aria-label="5 out of 5 stars">★★★★★</span></div>
            <blockquote>“Wild Water Creek Bhikiyasen was by far the best experience I have ever had.”</blockquote>
            <a href={reviewUrl} target="_blank" rel="noreferrer">Read the review on Google ↗</a>
          </article>
          <small className="review-note">Guest review excerpt shared for preview purposes. Read the original review on Google.</small>
        </section>

        <section className="closing">
          <img src={`${ASSETS}fire.webp`} alt="A campfire evening by the river" loading="lazy" />
          <div><p className="eyebrow">Your time away starts here</p><h2>Come find your<br /><i>river rhythm.</i></h2><a className="button" href={waLink('Hi! I’d like to plan a stay at Wild Water Creek.')}>Ask us about dates ↗</a></div>
        </section>
      </main>
      <footer className="footer">
        <a className="wordmark" href="#home"><img src={`${ASSETS}IMG_5044_20261127_220302_0000.png`} alt="" /><span>Wild Water <b>Creek</b></span></a>
        <p>Riverside stays and wild days in Uttarakhand.</p>
        <div className="footer-links"><a href="https://www.instagram.com/wildwatercreek/" target="_blank" rel="noreferrer">Instagram ↗</a><a href="https://www.facebook.com/wildwatercreek/" target="_blank" rel="noreferrer">Facebook ↗</a><a href="https://www.tripadvisor.com/Search?q=Wild%20Water%20Creek%20Uttarakhand" target="_blank" rel="noreferrer">Tripadvisor ↗</a></div>
        <small>© 2026 Wild Water Creek</small>
      </footer>
    </>
  )
}

export default App
