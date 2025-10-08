import react from 'react';

import reactDom from 'react-dom/client';
import App from './App';

const root = reactDom.createRoot(document.getElementById("joy"));
root.render(
    <React.StrictMode>
    <App />
    </React.StrictMode>
);


