import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import Aptitude from './pages/Aptitude';
import Exam from './pages/Exam';
import Pyq from './pages/Pyq';
import TechnicalAssessment from './pages/TechnicalAssessment';
import AiLiteracy from './pages/AiLiteracy';
import About from './pages/About';
import Feedback from './pages/Feedback';

export default function App() {
  return (
    <div className="app-wrapper">
      <ScrollToTop />
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/aptitude" element={<Aptitude />} />
          <Route path="/exam" element={<Exam />} />
          <Route path="/pyq" element={<Pyq />} />
          <Route path="/technical" element={<TechnicalAssessment />} />
          <Route path="/ai-literacy" element={<AiLiteracy />} />
          <Route path="/about" element={<About />} />
          <Route path="/feedback" element={<Feedback />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
