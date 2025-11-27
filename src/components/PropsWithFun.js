import React from 'react';

function PropsWithFun(props) {
  var num1 = props.num;
  console.log(num1);
  if (num1 % 2 === 0) {
    console.log('Even Number');
  } else {
    console.log('Odd Number');
  }

  for (let i = 2; i <= num1; i++) {
    if (num1 % i === 0 && num1 % 1 === 0) {
      console.log('This is a Prime Number');
    } else {
      console.log('This is not a Prime Number');
    }
  }

  return (
    <div>
      <div> My Name is {props.name}</div>
      <div> My city is {props.city}</div>
      <div> My State is {props.state}</div>
      <div> The number is {props.num}</div>
    </div>
  );
}

export default PropsWithFun;
