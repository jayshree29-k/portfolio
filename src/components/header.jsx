import React from 'react';
import { Link } from 'react-router-dom';


const Header = () => {

  const navLinks = [
    { label: 'Home', to: '/' },
    { label: 'About Me', to: '/about' },
    { label: 'My Project', to: '/projects' },
    { label: 'Contact', to: '/contact' },
  ];

  return (
    <div className='header border-2 border-b-gray-400'>
      <nav className="navbar py-6 pt-4 pb-4 container ">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button className="icon-btn lg:hidden" aria-label="Menu">☰</button>
            <div className="brand cursor-pointer">
              <Link to="/">
                <h1 className='text-white font-bold uppercase text-4xl'>Portfolio </h1>
              </Link>
            </div>
          </div>

          <div className="nav-links hidden md:flex items-center gap-6 text-sm font-medium text-white">
            {navLinks.map((link) => (
              <Link key={link.label} to={link.to} className='cursor-pointer'>{link.label}</Link>
            ))}
          </div>
          </div>
      </nav>
    </div>
  );
};

export default Header;
