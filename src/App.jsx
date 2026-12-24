import { Routes, Route, Navigate } from 'react-router-dom';
import { BookmarksProvider } from './context/BookmarksContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Home from './pages/Home';
import Aptitude from './pages/Aptitude';
import TechnicalAssessment from './pages/TechnicalAssessment';
import CsCore from './pages/CsCore';
import AiLiteracy from './pages/AiLiteracy';
import Bookmarks from './pages/Bookmarks';
import Exam from './pages/Exam';
import About from './pages/About';
import Feedback from './pages/Feedback';

const gate = (node) => <ProtectedRoute>{node}</ProtectedRoute>;

export default function App() {
  return (
    <BookmarksProvider>
      <div className="app-wrapper">
        <ScrollToTop />
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={gate(<Home />)} />
            <Route path="/aptitude" element={gate(<Aptitude />)} />
            <Route path="/technical" element={gate(<TechnicalAssessment />)} />
            <Route path="/cs-core" element={gate(<CsCore />)} />
            <Route path="/ai-literacy" element={gate(<AiLiteracy />)} />
            <Route path="/bookmarks" element={gate(<Bookmarks />)} />
            <Route path="/exam" element={gate(<Exam />)} />
            <Route path="/about" element={gate(<About />)} />
            <Route path="/feedback" element={gate(<Feedback />)} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BookmarksProvider>
  );
}
