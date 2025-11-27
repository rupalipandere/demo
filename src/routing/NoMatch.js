import './style.css';
import Error from '../images/error.png';

const NoMatch = () => {
  return (
    <div>
      <h1>404 - Page Not Found</h1>
      <p>Sorry, the page you are looking for does not exist.</p>
      <img src={Error} height={400} width={400} />
    </div>
  );
};

export default NoMatch;
