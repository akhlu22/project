import { ArrowUpRight, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

function courseHighlights(courses) {
  if (!courses) return [];
  return courses
    .split(/[;,]/)
    .map((course) => course.trim())
    .filter((course) => course && course.length < 32)
    .slice(0, 3);
}

export default function CollegeCard({ college, index = 0 }) {
  const highlights = courseHighlights(college.courses);
  const university = college.recordType === 'university';

  return (
    <Link
      className={`college-card card-tone-${index % 4}`}
      to={`/colleges/${encodeURIComponent(college.id)}`}
      aria-label={`View details for ${college.name}`}
    >
      <div className="college-card-top">
        <span className="institution-badge">{university ? 'University' : college.category || 'College'}</span>
        <span className="card-arrow"><ArrowUpRight size={17} /></span>
      </div>
      <div className="college-card-body">
        <div className="college-monogram">{college.name.split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase()}</div>
        <h3>{college.name}</h3>
        <p className="college-location"><MapPin size={14} /> {college.district || 'Himachal Pradesh'}</p>
        {highlights.length > 0 ? (
          <div className="course-tags">
            {highlights.map((course) => <span key={course}>{course}</span>)}
          </div>
        ) : (
          <p className="muted-card-note">Course details not listed</p>
        )}
      </div>
      <div className="college-card-footer">
        <span>{college.affiliatedUniversity || (university ? college.category : 'Details & contact information')}</span>
        <span className="card-link-text">View profile</span>
      </div>
    </Link>
  );
}
