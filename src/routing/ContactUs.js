import React from 'react';
import Contactimg from '../images/contact us.avif';

function ContactUs() {
  return (
    <div>
      <h1>Contact Us Page</h1>
      <p>This is the Contact Us page of our website.</p>
      <img src={Contactimg} height={400} width={400} />
    </div>
  );
}

export default ContactUs;
