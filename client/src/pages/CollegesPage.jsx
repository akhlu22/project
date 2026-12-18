import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Filter, RotateCcw, SearchX } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import CollegeCard from '../components/CollegeCard.jsx';
import LoadingState from '../components/LoadingState.jsx';
import { apiRequest } from '../lib/api.js';

export default function CollegesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [district, setDistrict] = useState(searchParams.get('district') || '');
  const [degree, setDegree] = useState(searchParams.get('degree') || '');
  const [type, setType] = useState(searchParams.get('type') || 'college');
  const [page, setPage] = useState(Number(searchParams.get('page')) || 1);
  const [filters, setFilters] = useState({ districts: [], degrees: [] });
  const [result, setResult] = useState({ items: [], pagination: { pages: 0, total: 0 } });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    apiRequest('/colleges/filters')
      .then(setFilters)
      .catch((requestError) => setError(requestError.message));
  }, []);

  useEffect(() => {
    let controller;
    const timer = window.setTimeout(() => {
      setSearchParams((current) => {
        const next = new URLSearchParams(current);
        const values = { q: query.trim(), district, degree, type, page: String(page) };
        Object.entries(values).forEach(([key, value]) => value ? next.set(key, value) : next.delete(key));
        if (page === 1) next.delete('page');
        return next;
      }, { replace: true });

      const params = new URLSearchParams({ page: String(page), limit: '12', kind: type === 'university' ? 'university' : 'college' });
      if (query.trim()) params.set('q', query.trim());
      if (district) params.set('district', district);
      if (degree) params.set('degree', degree);
      if (type === 'government') params.set('category', 'Government');
      if (type === 'private') params.set('category', 'Private');

      controller = new AbortController();
      setLoading(true);
      setError('');
      apiRequest(`/colleges?${params.toString()}`, { signal: controller.signal })
        .then(setResult)
        .catch((requestError) => {
          if (requestError.name !== 'AbortError') setError(requestError.message);
        })
        .finally(() => {
          if (!controller.signal.aborted) setLoading(false);
        });
    }, 180);

    return () => {
      window.clearTimeout(timer);
      controller?.abort();
    };
  }, [query, district, degree, type, page, setSearchParams]);

  function changeFilter(setter, value) {
    setter(value);
    setPage(1);
  }

  function clearFilters() {
    setQuery('');
    setDistrict('');
    setDegree('');
    setType('college');
    setPage(1);
  }

  return (
    <section className="directory-page">
      <div className="directory-banner">
        <div className="page-container directory-banner-inner">
          <div>
            <div className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> THE HIMACHAL DIRECTORY</div>
            <h1>Find your <em>fit.</em></h1>
            <p>Search colleges by course, district, or name. Your next chapter is closer than you think.</p>
          </div>
          <div className="directory-count-bubble">
            <span className="count-bubble-number">{result.pagination.total || '—'}</span>
            <span>{type === 'university' ? 'universities' : 'matching profiles'}</span>
          </div>
        </div>
      </div>

      <div className="page-container directory-content">
        <aside className="filter-panel">
          <div className="filter-title"><Filter size={17} /><strong>Refine your search</strong></div>
          <label className="field-label" htmlFor="directory-search">Search</label>
          <div className="filter-search">
            <input id="directory-search" value={query} onChange={(event) => changeFilter(setQuery, event.target.value)} placeholder="College, course..." />
          </div>

          <label className="field-label" htmlFor="district-filter">District</label>
          <select id="district-filter" value={district} onChange={(event) => changeFilter(setDistrict, event.target.value)}>
            <option value="">All districts</option>
            {filters.districts.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>

          <label className="field-label" htmlFor="degree-filter">Degree or course</label>
          <select id="degree-filter" value={degree} onChange={(event) => changeFilter(setDegree, event.target.value)}>
            <option value="">All courses</option>
            {filters.degrees.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>

          <label className="field-label" htmlFor="type-filter">Institution type</label>
          <select id="type-filter" value={type} onChange={(event) => changeFilter(setType, event.target.value)}>
            <option value="college">All colleges</option>
            <option value="government">Government colleges</option>
            <option value="private">Private colleges</option>
            <option value="university">Universities</option>
          </select>
          <button className="clear-filters" onClick={clearFilters}><RotateCcw size={14} /> Clear filters</button>
          <div className="filter-footnote"><span className="tiny-sparkle">✳</span> Course lists may change each academic year. Confirm directly with the institution.</div>
        </aside>

        <div className="directory-results">
          <div className="results-toolbar">
            <div><span className="results-label">EXPLORE</span><h2>{type === 'university' ? 'Universities' : 'College profiles'}</h2></div>
            {!loading && !error ? <span className="results-total">{result.pagination.total} results</span> : null}
          </div>

          {loading ? <LoadingState /> : null}
          {!loading && error ? (
            <div className="empty-state">
              <SearchX size={32} />
              <h3>We couldn’t load the directory</h3>
              <p>{error}. Check that the API and MongoDB are running, then try again.</p>
            </div>
          ) : null}
          {!loading && !error && result.items.length === 0 ? (
            <div className="empty-state">
              <SearchX size={32} />
              <h3>No matching profiles yet</h3>
              <p>Try a different course or district, or clear the filters to see more results.</p>
              <button className="button button-outline" onClick={clearFilters}>Clear filters</button>
            </div>
          ) : null}
          {!loading && !error && result.items.length > 0 ? (
            <>
              <div className="college-grid directory-grid">
                {result.items.map((college, index) => <CollegeCard key={college.id} college={college} index={index} />)}
              </div>
              {result.pagination.pages > 1 ? (
                <div className="pagination">
                  <button disabled={page <= 1} onClick={() => setPage((current) => current - 1)}><ArrowLeft size={16} /> Previous</button>
                  <span>Page {page} of {result.pagination.pages}</span>
                  <button disabled={page >= result.pagination.pages} onClick={() => setPage((current) => current + 1)}>Next <ArrowRight size={16} /></button>
                </div>
              ) : null}
            </>
          ) : null}
        </div>
      </div>
    </section>
  );
}
