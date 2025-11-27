import { Component } from 'react';
import './ControlledForm.css';

class ControlledForm extends Component {
  constructor() {
    super();
    this.state = {
      userName: '',
      address: '',
      profession: '',
    };
  }
  onFormSubmit = (event) => {
    alert(this.state.userName + ' ' + this.state.address + ' ' + this.state.profession);
    event.preventDefault();
  };

  changeState = (event) => {
    this.setState({ [event.target.name]: event.target.value });
  };

  changeUserName = (event) => {
    this.setState({ userName: event.target.value });
  };

  changeProfession = (event) => {
    this.setState({ profession: event.target.value });
  };

  changeAddress = (event) => {
    this.setState({ address: event.target.value });
  };
  render() {
    return (
      <div>
        <form onSubmit={this.onFormSubmit}>
          <h1>Controlled Form</h1>

          <label>User Name:</label>
          <input type='text' name='userName' value={this.state.userName} onChange={this.changeState} />
          <br />
          <br />

          <label>Address:</label>
          <textarea name='address' value={this.state.address} onChange={this.changeState} />
          <br />
          <br />
          <label>Profession:</label>
          <select name='profession' onChange={this.changeState}>
            Select an Options
            <option value={''} selected disabled hidden>
              --Select--
            </option>
            <option value={'Developer'}>Developer</option>
            <option value={'Designer'}>Designer</option>
            <option value={'Manager'}>Manager</option>
            <option value={'Other'}>Other</option>
          </select>

          <br />
          <br />
          <button type='submit'>Submit Details</button>
        </form>
      </div>
    );
  }
}

export default ControlledForm;
