import { Component } from 'react';

class ClassWithProps extends Component {
  render() {
    return (
      <div>
        <h1>Module name is {this.props.name}</h1>
        <p>My favourite tool is {this.props.tool}</p>
      </div>
    );
  }
}
export default ClassWithProps;
