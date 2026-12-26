import { initializeIcons } from '@fluentui/react';
import * as React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

initializeIcons();
createRoot(document.getElementById('root')).render(<App />);
