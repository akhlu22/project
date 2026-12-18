import { useEffect, useState } from 'react';
import { ArrowDownRight, ArrowRight, ArrowUpRight, Compass, GraduationCap, Mountain, MoveUpRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import CollegeCard from '../components/CollegeCard.jsx';
import CollegeSearch from '../components/CollegeSearch.jsx';
import LoadingState from '../components/LoadingState.jsx';
import { apiRequest } from '../lib/api.js';

export default function HomePage() {
  const [query, setQuery] = useState('');
  const [stats, setStats] = useState(null);
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    Promise.all([
      apiRequest('/colleges/stats'),
      apiRequest('/colleges?limit=3&page=1&kind=college')
    ]).then(([nextStats, response]) => {
      if (!active) return;
      setStats(nextStats);
      setFeatured(response.items);
    }).catch((requestError) => {
      if (active) setError(requestError.message);
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => { active = false; };
  }, []);

  function submitSearch(event) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    navigate(`/colleges${params.size ? `?${params}` : ''}`);
  }

  return (
    <>
      <section className="hero-section">
        <div className="hero-ambient hero-ambient-one" />
        <div className="hero-ambient hero-ambient-two" />
        <div className="hero-inner page-container">
          <div className="hero-copy">
            <div className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> YOUR NEXT CHAPTER STARTS HERE</div>
            <h1>Find your place<br />to <em>grow.</em></h1>
            <p className="hero-description">
              Explore colleges across Himachal Pradesh. Compare courses, discover districts, and take your next step with confidence.
            </p>
            <CollegeSearch
              value={query}
              onChange={setQuery}
              onSubmit={submitSearch}
              placeholder="Try “BCA”, “Kangra” or a college name"
            />
            <div className="hero-note">
              <span className="note-avatars"><i>A</i><i>R</i><i>S</i></span>
              <span>One place to explore your options across the hills.</span>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="art-sun" />
            <svg className="mountain-art" viewBox="0 0 640 500" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 350L130 180L202 269L335 74L480 258L542 185L640 318V500H0V350Z" fill="#AEC9AE" />
              <path d="M110 500L273 247L365 353L471 218L640 441V500H110Z" fill="#5E8B74" />
              <path d="M0 500L148 324L246 430L353 295L505 500H0Z" fill="#2B5B4B" />
              <path d="M335 74L299 125L335 116L364 146L365 127L392 143L335 74Z" fill="#F4F4E9" />
              <path d="M130 180L107 211L132 204L154 224L157 208L176 220L130 180Z" fill="#F4F4E9" />
              <path d="M471 218L449 247L474 239L492 256L495 241L512 249L471 218Z" fill="#F4F4E9" />
              <path d="M0 437C92 396 146 417 222 393C311 365 389 384 471 361C545 340 603 359 640 343V500H0V437Z" fill="#173F36" />
              <path d="M0 462C110 424 184 453 270 426C373 393 466 418 547 397C585 387 618 385 640 390V500H0V462Z" fill="#12372F" />
            </svg>
            <div className="floating-card floating-card-top">
              <span className="floating-icon"><Compass size={18} /></span>
              <span><strong>12 districts</strong><small>One beautiful state</small></span>
              <ArrowUpRight size={17} />
            </div>
            <div className="floating-card floating-card-bottom">
              <span className="floating-icon floating-icon-gold"><GraduationCap size={19} /></span>
              <span><strong>Your future, closer</strong><small>Start exploring today</small></span>
              <MoveUpRight size={17} />
            </div>
            <div className="art-stamp"><Mountain size={18} /><span>HIMACHAL<br />PRADESH</span></div>
          </div>
        </div>
        <a className="scroll-cue" href="#discover"><span>SCROLL TO DISCOVER</span><ArrowDownRight size={15} /></a>
      </section>

      <section className="stats-strip">
        <div className="stats-inner page-container">
          <div className="stats-intro">The right choice<br /><span>begins with a look.</span></div>
          <div className="stat-item"><strong>{stats ? stats.collegeCount : '—'}</strong><span>college profiles</span></div>
          <div className="stat-item"><strong>{stats ? stats.universityCount : '—'}</strong><span>universities</span></div>
          <div className="stat-item"><strong>{stats ? stats.districtCount : '—'}</strong><span>districts to explore</span></div>
          <Link className="stats-link" to="/colleges">Explore directory <ArrowRight size={17} /></Link>
        </div>
      </section>

      <section className="discover-section page-container" id="discover">
        <div className="section-heading">
          <div>
            <div className="eyebrow"><span className="eyebrow-dot" /> A GOOD PLACE TO BEGIN</div>
            <h2>Explore what’s<br /><em>possible.</em></h2>
          </div>
          <div className="section-heading-side">
            <p>From bustling campus towns to quieter corners of the hills, find a college that feels right for you.</p>
            <Link className="text-link" to="/colleges">Browse all colleges <ArrowUpRight size={17} /></Link>
          </div>
        </div>
        {loading ? <LoadingState label="Loading the directory..." /> : null}
        {!loading && error ? (
          <div className="inline-notice" role="status">
            <span>College listings will appear here once the database is connected.</span>
            <Link to="/colleges">Open directory <ArrowRight size={16} /></Link>
          </div>
        ) : null}
        {!loading && !error && featured.length > 0 ? (
          <div className="college-grid featured-grid">
            {featured.map((college, index) => <CollegeCard key={college.id} college={college} index={index} />)}
          </div>
        ) : null}
      </section>

      <section className="how-section" id="how-it-works">
        <div className="how-inner page-container">
          <div className="how-heading">
            <span className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> A CLEARER WAY FORWARD</span>
            <h2>Less searching.<br /><em>More dreaming.</em></h2>
            <p>Everything you need to start comparing your options, gathered in one helpful place.</p>
          </div>
          <div className="how-steps">
            <article className="how-step">
              <span className="step-number">01</span>
              <div><h3>Search your way</h3><p>Look up a course, a college name, or a district that feels like home.</p></div>
            </article>
            <article className="how-step">
              <span className="step-number">02</span>
              <div><h3>Get the full picture</h3><p>See available courses, contact details, websites, and university affiliations.</p></div>
            </article>
            <article className="how-step">
              <span className="step-number">03</span>
              <div><h3>Make it yours</h3><p>Create an account and keep your next steps connected to you.</p></div>
            </article>
          </div>
        </div>
      </section>

      <section className="final-cta page-container">
        <div className="cta-mark"><Mountain size={26} /></div>
        <div><span className="eyebrow">YOUR JOURNEY, YOUR CHOICE</span><h2>There’s a place for you<br />out there.</h2></div>
        <Link className="button button-dark" to="/colleges">Find your college <ArrowUpRight size={16} /></Link>
      </section>
    </>
  );
}
