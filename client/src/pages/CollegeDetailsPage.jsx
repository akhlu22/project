import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Globe2, GraduationCap, Mail, MapPin, Phone } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import LoadingState from '../components/LoadingState.jsx';
import { apiRequest } from '../lib/api.js';

function courseList(courses) {
  if (!courses) return [];
  return courses.split(/;\s*/).map((course) => course.trim()).filter(Boolean);
}

function externalLink(url) {
  if (!url) return '';
  return /^https?:\/\//i.test(url) ? url : `https://${url}`;
}

export default function CollegeDetailsPage() {
  const { collegeId } = useParams();
  const [college, setCollege] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    apiRequest(`/colleges/${encodeURIComponent(collegeId)}`)
      .then(({ item }) => { if (active) setCollege(item); })
      .catch((requestError) => { if (active) setError(requestError.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [collegeId]);

  if (loading) return <div className="page-container detail-loading"><LoadingState label="Loading institution profile..." /></div>;
  if (error || !college) {
    return (
      <div className="page-container detail-error">
        <Link className="back-link" to="/colleges"><ArrowLeft size={16} /> Back to directory</Link>
        <div className="empty-state"><h2>Profile unavailable</h2><p>{error || 'This institution was not found.'}</p></div>
      </div>
    );
  }

  const courses = courseList(college.courses);
  const website = externalLink(college.website);
  const universityWebsite = externalLink(college.universityWebsite);
  const isUniversity = college.recordType === 'university';

  return (
    <section className="detail-page">
      <div className="detail-hero">
        <div className="page-container">
          <Link className="back-link back-link-light" to="/colleges"><ArrowLeft size={16} /> Back to directory</Link>
          <div className="detail-hero-grid">
            <div>
              <span className="institution-badge institution-badge-light">{college.category || 'Institution'}</span>
              <h1>{college.name}</h1>
              <p className="detail-location"><MapPin size={17} /> {college.address || college.district || 'Himachal Pradesh'}</p>
            </div>
            <div className="detail-hero-seal"><GraduationCap size={42} /><span>{college.district || 'Himachal Pradesh'}</span></div>
          </div>
        </div>
      </div>

      <div className="page-container detail-layout">
        <div className="detail-main">
          <section className="detail-panel">
            <div className="panel-heading"><span className="panel-icon"><GraduationCap size={19} /></span><div><span className="eyebrow">ACADEMICS</span><h2>{isUniversity ? 'Program information' : 'Courses & programs'}</h2></div></div>
            {courses.length ? (
              <div className="course-list">
                {courses.map((course, index) => <span className="course-pill" key={`${course}-${index}`}>{course}</span>)}
              </div>
            ) : <p className="detail-muted">Course information is not listed in the directory.</p>}
            <p className="small-disclaimer">Programs and subjects can change. Please confirm current availability with the institution.</p>
          </section>

          <section className="detail-panel">
            <div className="panel-heading"><span className="panel-icon panel-icon-gold"><MapPin size={18} /></span><div><span className="eyebrow">LOCATION</span><h2>Find the campus</h2></div></div>
            <p className="address-text">{college.address || college.district || 'Address not listed in the directory.'}</p>
            {college.district ? <span className="district-chip">{college.district} district</span> : null}
          </section>

          <section className="detail-panel fee-panel">
            <div className="fee-symbol">₹</div>
            <div><span className="eyebrow">FEES</span><h2>{college.annualFee ? `₹${college.annualFee.toLocaleString('en-IN')}` : 'Contact institution for current fees'}</h2>
              <p>{college.feeAcademicYear ? `Fee information for ${college.feeAcademicYear}.` : college.feeStatus || 'Fee details were not available in the supplied directory.'}</p>
            </div>
          </section>
        </div>

        <aside className="contact-panel">
          <span className="eyebrow">TAKE THE NEXT STEP</span>
          <h2>Connect with<br />the institution.</h2>
          <p>For the latest admission dates, fees, and eligibility, contact the college directly.</p>
          <div className="contact-actions">
            {college.phone ? <a href={`tel:${college.phone.replace(/[^\d+]/g, '')}`}><Phone size={17} /><span><small>CALL THE OFFICE</small>{college.phone}</span><ArrowUpRight size={15} /></a> : <div className="contact-unavailable"><Phone size={17} /><span><small>PHONE</small>Not listed</span></div>}
            {college.email ? <a href={`mailto:${college.email}`}><Mail size={17} /><span><small>EMAIL</small>{college.email}</span><ArrowUpRight size={15} /></a> : null}
            {website ? <a href={website} target="_blank" rel="noreferrer"><Globe2 size={17} /><span><small>OFFICIAL WEBSITE</small>Visit institution site</span><ArrowUpRight size={15} /></a> : <div className="contact-unavailable"><Globe2 size={17} /><span><small>WEBSITE</small>Not listed</span></div>}
          </div>
          {college.affiliatedUniversity ? (
            <div className="affiliation-box">
              <span className="eyebrow">AFFILIATED UNIVERSITY</span>
              <strong>{college.affiliatedUniversity}</strong>
              {universityWebsite ? <a href={universityWebsite} target="_blank" rel="noreferrer">University website <ArrowUpRight size={14} /></a> : null}
            </div>
          ) : null}
          <p className="contact-disclaimer">Directory information is provided for discovery. Verify it directly before applying.</p>
        </aside>
      </div>
    </section>
  );
}
