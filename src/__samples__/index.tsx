import { FluentProvider, webLightTheme } from '@fluentui/react-components';
import * as React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

createRoot(document.getElementById('root')).render(
    <FluentProvider theme={webLightTheme}>
        <App />
    </FluentProvider>
);
