import { Component, createRef } from 'react';
import './ControlledForm.css';

class UnControlledForm extends Component {
  constructor() {
    super();
    this.userNameRef = createRef();
    this.addressRef = createRef();
    this.updateSubmit = this.updateSubmit.bind(this);
    //bind methos to bind evennt handling method to class and pass the argument to that function
  }
  updateSubmit() {
    alert(
      'User Name is ' + this.userNameRef.current.value + 'and' + ' Company Name is ' + this.addressRef.current.value
    );
  }

  render() {
    return (
      <div>
        <form onSubmit={this.updateSubmit}>
          <h1>UnControlled Form</h1>
          <label>User Name:</label>
          <input type='text' name='userName' ref={this.userNameRef} />
          <br />
          <br />
          <label>Company Name:</label>
          <input type='text' name='address' ref={this.addressRef} />
          <br />
          <br />
          <button type='submit'>Submit</button>
        </form>
      </div>
    );
  }
}

export default UnControlledForm;
