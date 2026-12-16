
import './Navbar.css';
import logo from '/assets/logo.png'
import { Link } from 'react-router-dom';


const Navbar = () => {
  return (

<nav className="navbar">
  <div className="navbar-left">
    <img src={logo} alt = "LearnPy Logo" className = "logo"/>
    <a href="/" className="logo">
      LearnPy
    </a>
  </div>
  <div className="navbar-center">
    <ul className="nav-links">
      <li>
        <a href="/Lessons">Lessons</a>
      </li>
      <li>
        <a href="/cheat-sheets">Cheat Sheets</a>
      </li>
      <li>
        <Link to="/about">About</Link>
      </li>
    </ul>
  </div>
  <div className="navbar-right">
    Settings
  </div>
</nav>
);
};

export default Navbar;