// index.tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import {App} from './App';
import { ThemeProvider, CssBaseline } from '@mui/material';
import theme from './theme';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';


const root = ReactDOM.createRoot(document.getElementById('root')!);
root.render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <App />
    </ThemeProvider>
  </React.StrictMode>
);




