import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import './Navbar.css'; 
import { useSelector, useDispatch } from 'react-redux'; 
import { toggleTheme } from '../redux/theme/themeSlice';

const Navbar = () => {
 // const navigate = useNavigate(); // useNavigate hook to programmatically navigate
  const dispatch = useDispatch();
  const darkMode = useSelector((state) => state.theme.darkMode); // Access the dark mode state from Redux

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4 py-3 shadow-sm">
        <div className="container-fluid">
          <span className="navbar-brand fw-bold">📚 BookLibrary</span>
          <div className="navbar-nav d-flex flex-row gap-3">
            <NavLink className="nav-link text-white" to="/">Home</NavLink>
            <NavLink className="nav-link text-white" to='/add'>+ Add Book</NavLink>
            <NavLink className="nav-link text-white" onClick={() => dispatch(toggleTheme())}>
              {darkMode ? '🔆' : '🌑'}
            </NavLink>
          </div>
        </div>
      </nav>

      {/* Filter buttons bar */}
      <div className={`py-2 px-4 d-flex justify-content-center gap-3 border-bottom ${darkMode ? 'bg-dark' : 'bg-light'}`}>
        <NavLink to="/books" className={`btn btn-sm ${darkMode ? 'btn-outline-primary' : 'btn-outline-primary'}`}>All</NavLink>
        <NavLink to="/books?filter=read" className={`btn btn-sm ${darkMode ? 'btn-outline-success' : 'btn-outline-success'}`}>Read</NavLink>
        <NavLink to="/books?filter=unread" className={`btn btn-sm ${darkMode ? 'btn-outline-warning' : 'btn-outline-warning'}`}>Unread</NavLink>
      </div>
    </>
  );
};

export default Navbar;
// The Navbar component provides navigation links for the book library application.