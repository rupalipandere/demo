import { Component } from 'react';

class EventDemo extends Component {
  constructor() {
    super();
    this.state = {
      companyName: '',
      name: '',
      city: '',
    };
  }

  changeCompanyName = (event) => {
    this.setState({
      companyName: event.target.value,
    });
  };

  changeName = (event) => {
    this.setState({
      name: event.target.value,
    });
  };

  render() {
    return (
      <div>
        <h2>Event Function Component</h2>

        <label htmlFor='cname'>Company Name: </label>
        <input type='text' onChange={this.changeCompanyName} id='cname' />
        <br />
        <h3>You have enetred Company Name: {this.state.companyName}</h3>
        <label htmlFor='name'>Name: </label>
        <input type='text' onChange={this.changeName} id='name' />
        <h3>You have enetred Name: {this.state.name}</h3>
        <label htmlFor='city'>City: </label>
        <input
          type='text'
          id='city'
          onChange={(event) => {
            this.setState({ city: event.target.value });
          }}
        />
        <h3>You have enetred City: {this.state.city}</h3>
      </div>
    );
  }
}
export default EventDemo;
