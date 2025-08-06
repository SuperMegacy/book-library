import React from 'react';

const Footer = () => (
  <footer className="bg-dark text-light text-center py-3 mt-auto">
    <div>© {new Date().getFullYear()} BookLibrary by Emanuel</div>
  </footer>
);

export default Footer;
// The Footer component is a functional component that renders the footer of the application.
// It displays the current year and the author's name.