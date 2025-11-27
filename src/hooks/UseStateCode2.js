import React, { useState } from 'react';

function UseStateCode2() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [course, setCourse] = useState('');

  return (
    <div>
      <h2>useState Example 2</h2>
      <table border={3}>
        <tr>
          <th>NAME</th>
          <td>{name}</td>
        </tr>
        <tr>
          <th>Email</th>
          <td>{email}</td>
        </tr>
        <tr>
          <th>Mobile No</th>
          <td>{mobile}</td>
        </tr>
        <tr>
          <th>Course</th>
          <td>{course}</td>
        </tr>
      </table>
      <button
        onClick={() => {
          setName('Rupali');
          setEmail('ram@gmail.com');
          setCourse('Java');
          setMobile('9874561230');
        }}
      >
        Show me Details
      </button>
    </div>
  );
}

export default UseStateCode2;
