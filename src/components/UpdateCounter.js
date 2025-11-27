import { Component } from 'react';

class UpdateCounter extends Component {
  constructor() {
    super();
    this.state = {
      countIncrement: 0,
      countDecrement: 100,
    };
  }

  increment = () => {
    this.setState({
      countIncrement: this.state.countIncrement + 1,
    });
  };
  decrement = () => {
    this.setState({
      countDecrement: this.state.countDecrement - 1,
    });
  };
  render() {
    return (
      <div>
        <h3>The Increment Counter Value is : {this.state.countIncrement}</h3>
        <button onClick={this.increment}>Increment</button>

        <br />
        <h3>The Decrement Counter Value is : {this.state.countDecrement}</h3>
        <button onClick={this.decrement}>Decrement</button>
      </div>
    );
  }
}
export default UpdateCounter;
