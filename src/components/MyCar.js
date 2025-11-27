import { Component } from 'react';

class MyCar extends Component {
  constructor() {
    super();
    this.state = {
      color: 'red',
      model: 'Toyota',
    };
  }
  changeColor=()=> {
    this.setState({ color: 'blue', model: 'TATA' });
  }

  render() {
    return (
      <div>
        <h2>My Car Component</h2>
        <p>My Car is {this.state.model}</p>
        <p>Its color is {this.state.color}</p>
        <button onClick={() => this.changeColor()}>Change Color</button>
      </div>
    );
  }
}
export default MyCar;
