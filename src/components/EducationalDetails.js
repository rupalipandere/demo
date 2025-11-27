import React from 'react';

function EducationalDetails() {
  return (
    <div>
      <h1>My Favourite Details</h1>
      <table border={5} cellPadding={10}>
        <thead>
          <tr>
            <th>Aspects</th>
            <th>Values</th>
          </tr>
        </thead>
        <tr>
          <td>Favourite Trainer : </td>
          <td>Amruta Mam</td>
        </tr>
        <tr>
          <td>Favourite Food : </td>
          <td>Pani Puri</td>
        </tr>
        <tr>
          <td>Favourite Place : </td>
          <td>My Native Place</td>
        </tr>
        <tr>
          <td>Favourite Colour : </td>
          <td>Purple</td>
        </tr>
      </table>
    </div>
  );
}

export default EducationalDetails;
