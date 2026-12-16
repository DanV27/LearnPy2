import './Navbar.css';
import logo from '/assets/logo.png';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <img src={logo} alt="LearnPy Logo" className="logo" />
        <Link to="/" className="logo">
          LearnPy
        </Link>
      </div>
      <div className="navbar-center">
        <ul className="nav-links">
          <li>
            <Link to="/lessons">Lessons</Link>
          </li>
          <li>
            <Link to="/cheat-sheets">Cheat Sheets</Link>
          </li>
          <li>
            <Link to="/about">About</Link>
          </li>
        </ul>
      </div>
      <div className="navbar-right">Settings</div>
    </nav>
  );
};

export default Navbar;
