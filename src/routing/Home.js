import Nature from '../images/nature.jpg';
import './style.css';

const Home = () => {
  return (
    <div>
      <h1>Welcome to the Home Page</h1>
      <p>This is the main landing page of the application.</p>
      <img src={Nature} height={400} width={400} />
    </div>
  );
};

export default Home;
