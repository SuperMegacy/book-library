import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { store } from './redux/store';
import { BrowserRouter as Router } from 'react-router-dom';
import App from './App';
import 'bootstrap/dist/css/bootstrap.min.css'; // Bootstrap CSS

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>  {/*// Redux Provider to make the store available */}
      <Router>
        <App />
      </Router>
    </Provider>
  </React.StrictMode>
);
// This code sets up the main entry point for a React application.
// It uses ReactDOM to render the App component into the root element of the HTML document.
// The application is wrapped in a Redux Provider to make the Redux store available to all components.
// The BrowserRouter is used to enable routing in the application.
// The main CSS file is imported to style the application.
// The React.StrictMode is used to highlight potential problems in the application.