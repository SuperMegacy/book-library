// src/App.jsx
import { Routes, Route } from 'react-router-dom';
import { useSelector } from 'react-redux'; //  Needed for theme toggle
import { useEffect } from 'react'; //  Needed for useEffect
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ViewAll from './pages/ViewAll';
import BookModal from './components/BookModal';
import Notification from './components/Notification';
import './styles/theme.css'; // Custom dark/light theme styles

function App() {
  const darkMode = useSelector((state) => state.theme.darkMode);

  useEffect(() => {
    document.body.classList.toggle('dark-mode', darkMode);
  }, [darkMode]);

  return (
    <div className="d-flex flex-column min-vh-100 position-relative">
      <Navbar />
      <Notification />

      <main className="flex-grow-1 container my-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/books" element={<ViewAll />} />
          <Route path="/add" element={<BookModal />} />
          <Route path="/edit/:id" element={<BookModal />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
