import './App.css';
import Navbar from './components/Navbar.js';
import { Routes, Route } from 'react-router-dom';
import About from './about';

function App() {
  return (
    <div>
      {/* Rendering the Navbar here keeps it visible on ALL pages */}
      <Navbar />

      <Routes>
        {/* Home page content */}
        <Route
          path="/"
          element={
            <>
              <h1 className="main_q">What would you like to Learn?</h1>
              <p>
                Pick a Python concept, data structure, or algorithm. LearnPy
                writes a short lesson and links you to related topics.
              </p>
            </>
          }
        />

        {/* About page */}
        <Route path="/about" element={<About />} />
      </Routes>
    </div>
  );
}

export default App;
