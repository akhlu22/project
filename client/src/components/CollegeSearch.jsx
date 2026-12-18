import { Search } from 'lucide-react';

export default function CollegeSearch({ value, onChange, onSubmit, placeholder = 'College, course or district...' }) {
  return (
    <form className="search-bar" onSubmit={onSubmit}>
      <Search className="search-icon" size={20} />
      <input
        aria-label="Search colleges by name, course, or district"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
      />
      <button className="button button-primary search-submit" type="submit">Search</button>
    </form>
  );
}
