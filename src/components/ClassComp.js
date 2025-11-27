import { Component } from 'react';

class ClassComponent extends Component {
  render() {
    var a = 10;
    var b = 10;
    return (
      <div>
        <h1>This is Class Component</h1>
        <h2>The value of a is:{a}</h2>
        <h2>The value of b is:{b}</h2>
        <p>The addition of a b is {a + b}</p>
      </div>
    );
  }
}
export default ClassComponent;
