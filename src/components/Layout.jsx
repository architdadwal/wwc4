import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { WA } from '../data'
import { wa } from '../util'
import logo from '../assets/images/IMG_5044_20261127_220302_0000.png'

const LINKS = [['/', 'Home'], ['/trips', 'Trips'], ['/camps', 'Camps'], ['/gallery', 'Gallery'], ['/journal', 'Journal'], ['/contact', 'Contact']]

export const TopBar = () => (
  <div className="top"><div className="wrap">
    <span>📍 Bhikiyasain, Almora · Pancheshwar, Champawat</span>
    <span>💬 WhatsApp +{WA}</span>
  </div></div>
)

export function Nav() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <header className="nav"><div className="wrap">
      <Link to="/" className="brand" onClick={close} aria-label="Wild Water Creek home">
        <img src={logo} alt="Wild Water Creek" className="brand__logo" />
      </Link>
      <nav className={'menu' + (open ? ' open' : '')}>
        {LINKS.map(([to, t]) => <NavLink key={to} to={to} end={to === '/'} onClick={close}>{t}</NavLink>)}
      </nav>
      <a className="btn btn--sm nav__cta" href={wa('Hi! I’d like to book a stay at Wild Water Creek.')} target="_blank" rel="noreferrer">Book now</a>
      <button className="burger" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>{open ? '✕' : '☰'}</button>
    </div></header>
  )
}

export function GoogleReviews() {
  return (
    <section className="reviews sec" aria-labelledby="reviews-title">
      <div className="wrap">
        <div className="title">
          <span>Real words · Real adventures</span>
          <h2 id="reviews-title">A few stories from the river.</h2>
          <p>Kind words shared by guests after their time with Wild Water Creek.</p>
        </div>
        <article className="review-card">
          <div className="review-card__top">
            <div className="review-card__avatar" aria-hidden="true">M</div>
            <div><strong>Mathys Muller</strong><span>Bhikiyasain · Google review</span></div>
            <span className="review-card__stars" aria-label="5 out of 5 stars">★★★★★</span>
          </div>
          <blockquote>“Wild Water Creek Bhikiyasen was by far the best experience I have ever had.”</blockquote>
          <a href="https://maps.app.goo.gl/1TqPAYr9scKQxD6K6" target="_blank" rel="noreferrer">
            Read the review on Google <span aria-hidden="true">↗</span>
          </a>
        </article>
        <p className="reviews__note">Guest review excerpt shared for preview purposes. Read the original review on Google.</p>
      </div>
    </section>
  )
}

export function SocialLinks() {
  return (
    <section className="social" aria-label="Follow Wild Water Creek">
      <div className="wrap social__inner">
        <div><span className="social__eyebrow">Follow the journey</span><h2>Find us online</h2></div>
        <div className="social__links">
          <a href="https://www.instagram.com/wildwatercreek/" target="_blank" rel="noreferrer">Instagram <span aria-hidden="true">↗</span></a>
          <a href="https://www.facebook.com/wildwatercreek/" target="_blank" rel="noreferrer">Facebook <span aria-hidden="true">↗</span></a>
          <a href="https://www.tripadvisor.com/Search?q=Wild%20Water%20Creek%20Uttarakhand" target="_blank" rel="noreferrer">Tripadvisor <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>
  )
}

export const Footer = () => (
  <footer className="foot">
    <div className="wrap foot__grid">
      <div><img src={logo} alt="Wild Water Creek" className="brand__logo brand__logo--footer" /><p>Angling and adventure camps in the hills of Uttarakhand: Golden Mahseer, Goonch, trekking and birding.</p></div>
      <div><h4>Explore</h4><Link to="/trips">Trips</Link><Link to="/camps">Camps</Link><Link to="/gallery">Gallery</Link><Link to="/journal">Journal</Link></div>
      <div><h4>Camps</h4><Link to="/camps/bhikiyasain">Bhikiyasain</Link><Link to="/camps/pancheshwar">Pancheshwar</Link></div>
      <div><h4>Contact</h4><p>Bhikiyasain, Almora<br />Pancheshwar, Champawat<br />Uttarakhand, India</p><a href={wa('Hi!')} target="_blank" rel="noreferrer">WhatsApp us</a></div>
    </div>
    <p className="foot__copy">© 2026 Wild Water Creek. All rights reserved.</p>
  </footer>
)
