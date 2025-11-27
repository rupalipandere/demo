import React, { useState } from 'react';

function UseStateCode1() {
  const [showMessage, setShowMessage] = useState('Good Morning');
  return (
    <div>
      <div style={{ border: '1px solid', padding: '40px' }}>
        <h1>{showMessage}</h1>
        <button
          onClick={() => {
            setShowMessage('Have a great day ahead');
          }}
        >
          Say Hii
          
        </button>
      </div>
    </div>
  );
}

export default UseStateCode1;
