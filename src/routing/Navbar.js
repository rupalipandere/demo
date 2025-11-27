import React from 'react';
import { Link } from 'react-router-dom';
import './style.css';

function Navbar() {
  const myStyle = {
    backgroundColor: 'darkred',
    padding: '10px',
    color: 'white',
  };
  return (
    <div>
      <nav style={myStyle}>
        <Link to='/'>Home</Link> | &nbsp;&nbsp;
        <Link to='/about'>About</Link> |&nbsp;&nbsp;
        <Link to='/contactus'>Contact Us</Link>
      </nav>
    </div>
  );
}

export default Navbar;
