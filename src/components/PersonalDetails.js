import React from 'react';

function PersonalDetails() {
  return (
    <div>
      <h1>My Details</h1>
      <table border={5} cellPadding={10}>
        <thead>
          <tr>
            <th>Aspects</th>
            <th>Values</th>
          </tr>
        </thead>
        <tr>
          <td>Name : </td>
          <td>Rupali</td>
        </tr>
        <tr>
          <td>Age : </td>
          <td>25</td>
        </tr>
        <tr>
          <td>Date Of Birth : </td>
          <td>
            28 <sup>th</sup> Jan 2000
          </td>
        </tr>
        <tr>
          <td>Qualification : </td>
          <td>MSc Computer Science</td>
        </tr>
        <tr>
          <td>Mobile Number : </td>
          <td>8421831088</td>
        </tr>
        <tr>
          <td>Email Id : </td>
          <td>rupalipandere.roop@gmail.com</td>
        </tr>
      </table>
    </div>
  );
}

export default PersonalDetails;
