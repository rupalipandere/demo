import { Component } from 'react';

class MoviClassComponent extends Component {
  render() {
    var moviName = 'Saiyaara';
    var director = 'Mohit Suri';
    var Producers = 'Yash Raj Films';
    var Release_date = 'July 18, 2025';
    return (
      <div>
        {/* <h2>Movie Details using Class Component</h2>
        <p>Movie Name: {moviName}</p>
        <p>Director: {director}</p>
        <p>Producers: {Producers}</p>
        <p>Release Date: {Release_date}</p> */}
        <table border='10'>
          <thead>
            <tr>
              <th colSpan='2'>Movie Details using Class Component</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Movie Name</td>
              <td>{moviName}</td>
            </tr>
            <tr>
              <td>Director</td>
              <td>{director}</td>
            </tr>
            <tr>
              <td>Producers</td>
              <td>{Producers}</td>
            </tr>
            <tr>
              <td>Release Date</td>
              <td>{Release_date}</td>
            </tr>
          </tbody>
        </table>
      </div>
    );
  }
}
export default MoviClassComponent;
