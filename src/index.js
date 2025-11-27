import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { Store } from './Redux/Store';

//**************** With JSX DOM ******************/
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Provider store={Store}>
        <App />
      </Provider>
    </BrowserRouter>
  </React.StrictMode>
);

//**************** Without JSX DOM ******************/
// const element = React.createElement(
//   'div',
//   { className: 'my-comtainer' },
//   React.createElement('h1', null, 'Good Morning'),
//   React.createElement('div', { className: 'my-app' }, React.createElement('h1', null, 'Bye Bye'))
// );

// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(element);

reportWebVitals();
