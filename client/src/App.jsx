import { Link, Route, Routes } from 'react-router-dom';
import Header from './components/Header.jsx';
import HomePage from './pages/HomePage.jsx';
import CollegesPage from './pages/CollegesPage.jsx';
import CollegeDetailsPage from './pages/CollegeDetailsPage.jsx';
import AuthPage from './pages/AuthPage.jsx';

export default function App() {
  return (
    <div className="app-shell">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/colleges" element={<CollegesPage />} />
          <Route path="/colleges/:collegeId" element={<CollegeDetailsPage />} />
          <Route path="/login" element={<AuthPage mode="login" />} />
          <Route path="/register" element={<AuthPage mode="register" />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      <footer className="site-footer">
        <div className="footer-inner">
          <Link className="brand brand-light" to="/">
            <span className="brand-mark"><span /></span>
            <span>campus<span className="brand-hp">hp</span></span>
          </Link>
          <p>Made for the next generation of Himachal.</p>
          <span className="footer-note">Always verify admission details with the institution.</span>
        </div>
      </footer>
    </div>
  );
}
