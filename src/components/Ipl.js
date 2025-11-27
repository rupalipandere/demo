import React from 'react';

function SemiFinal() {
  return (
    <div style={{ border: '4px solid black', backgroundColor: 'pink', color: 'rebeccapurple', fontWeight: 'bold' }}>
      <h1>SemiFinal score is 198runs</h1>
    </div>
  );
}

const Final = () => {
  return (
    <div style={{ border: '4px solid black', backgroundColor: 'lightgreen', color: 'green', fontWeight: 'bold' }}>
      <h1>Final score is 201 runs</h1>
    </div>
  );
};
const myStyle = {
  border: '4px solid black',
  backgroundColor: 'lightblue',
  color: 'blue',
  fontWeight: 'bold',
};
const Result = () => {
  return React.createElement(
    'div',
    { style: myStyle },
    React.createElement('h1', null, 'India won the IPL 2024 by 3 runs')
  );
};

export { SemiFinal, Final, Result };
