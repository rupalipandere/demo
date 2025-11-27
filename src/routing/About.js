import React from 'react';
import Aboutimg from '../images/about us.jpg';

function About() {
  return (
    <div>
      <h1>About Us</h1>
      <p>This page contains information about our application and team.</p>
      <img src={Aboutimg} height={400} width={400} />
    </div>
  );
}

export default About;
