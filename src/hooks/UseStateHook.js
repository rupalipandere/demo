import React, { useState } from 'react';

function UseStateHook() {
  const [count, setCount] = useState(100);
  const [name, setName] = useState('');

  return (
    <div>
      <h1>UseState Hook</h1>
      <h4>The Count is {count}</h4>
      <hr />
      <h4>Your Name is {name}</h4>
      <button
        onClick={() => {
          setCount(count + 1);
          setName('Rupali');
        }}
      >
        Increment
      </button>
    </div>
  );
}

export default UseStateHook;
