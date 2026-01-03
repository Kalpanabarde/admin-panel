// theme.ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  typography: {
    fontFamily: `'Inter', 'Roboto', 'Arial', sans-serif`,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: `
        body {
          font-family: 'Inter', sans-serif !important;
        }
      `,
    },
  },
});

export default theme;
