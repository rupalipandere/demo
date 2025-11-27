const { Component } = require('react');

class Converter extends Component {
  constructor() {
    super();
    this.state = {
      rupees: '',
      usd: '',
      euro: '',
      yen: '',
    };
  }

  changeRupees = (event) => {
    this.setState({ rupees: event.target.value });
  };

  usdConverter = () => {
    const usdValue = this.state.rupees / 82;
    this.setState({ usd: Number(usdValue.toFixed(2)) });
  };

  euroConverter = () => {
    this.setState({ euro: Number(this.state.rupees / 90).toFixed(2) });
  };
  yenConverter = () => {
    this.setState({ yen: Number(this.state.rupees / 0.63).toFixed(2) });
  };

  render() {
    return (
      <div>
        <h2>Converter Component</h2>
        <label htmlFor='rupees'>Value in Rupees:</label>
        <input type='number' id='rupees' />
        <br />
        <br />
        <button onClick={this.usdConverter}>Convert to USD</button>
        <h3>Converted Value in USD: {this.state.usd}</h3>

        <button onClick={this.euroConverter}>Convert to Euro</button>
        <h3>Converted Value in Euro:{this.state.euro} </h3>

        <button onClick={this.yenConverter}>Convert to Yen</button>
        <h3>Converted Value in Yen: {this.state.yen}</h3>
      </div>
    );
  }
}
export default Converter;
