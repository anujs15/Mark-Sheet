import React from 'react' // Import React library
import ReactDOM from 'react-dom/client' // Import ReactDOM for rendering
import App from './App' // Import the main App component
import './index.css' // Import global styles

// Create a React root and render the App component
ReactDOM.createRoot(document.getElementById('root')).render(
  // StrictMode enables additional checks and warnings during development
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
