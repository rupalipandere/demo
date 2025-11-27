import { Component } from 'react';

class Calculator extends Component {
  constructor() {
    super();
    this.state = {
      value1: '',
      value2: '',
      result: '',
    };
  }

  changeValue1 = (event) => {
    this.setState({
      value1: event.target.value,
    });
  };

  changeValue2 = (event) => {
    this.setState({
      value2: event.target.value,
    });
  };

  add = () => {
    this.setState({
      result: Number(this.state.value1) + Number(this.state.value2),
    });
  };
  sub = () => {
    this.setState({
      result: Number(this.state.value1) - Number(this.state.value2),
    });
  };
  mul = () => {
    this.setState({
      result: Number(this.state.value1) * Number(this.state.value2),
    });
  };
  div = () => {
    this.setState({
      result: Number(this.state.value1) / Number(this.state.value2),
    });
  };

  render() {
    return (
      <div>
        <h2>Calculator Component</h2>
        <label htmlFor='value1'>Enter Value 1:</label>
        <input type='number' id='value1' onChange={this.changeValue1} />
        <p>value 1 : {this.state.value1}</p>
        <br />
        <label htmlFor='value2'>Enter Value 2:</label>
        <input type='number' id='value2' onChange={this.changeValue2} />
        <br />
        <button onClick={this.add}>Addition</button>
        <button onClick={this.sub}>Subtraction</button>
        <button onClick={this.mul}>Multiplication</button>
        <button onClick={this.div}>Division</button>

        <p>The Result of two numbers :{this.state.result}</p>
      </div>
    );
  }
}
export default Calculator;
