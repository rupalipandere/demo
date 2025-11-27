import { Component } from 'react';

class ClassCompEg extends Component {
  constructor() {
    super();
    this.state = {
      name: '',
      mobile: '',
      email: '',
      course: '',
    };
  }

  onClickShowDetails = () => {
    this.setState({
      name: 'Rupali',
      email: 'ram@gmail.com',
      mobile: '9874561230',
      course: 'Java',
    });
  };
  render() {
    return (
      <div>
        <h2>Class Component Example</h2>
        <div>
          <h2>useState Example 2</h2>
          <table border={3}>
            <tr>
              <th>NAME</th>
              <td>{this.state.name}</td>
            </tr>
            <tr>
              <th>Email</th>
              <td>{this.state.email}</td>
            </tr>
            <tr>
              <th>Mobile No</th>
              <td>{this.state.mobile}</td>
            </tr>
            <tr>
              <th>Course</th>
              <td>{this.state.course}</td>
            </tr>
          </table>
          <button onClick={this.onClickShowDetails}>Show me Details</button>
        </div>
      </div>
    );
  }
}

export default ClassCompEg;
