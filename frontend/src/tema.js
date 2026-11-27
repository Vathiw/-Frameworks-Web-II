import { createTheme } from '@mui/material/styles';

/** Tema visual (Material-UI) usado em toda a aplicação. */
const tema = createTheme({
  palette: {
    primary: { main: '#1e3a5f' },
    secondary: { main: '#d4a373' },
    background: { default: '#f5f7fa' },
  },
  shape: { borderRadius: 10 },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    button: { textTransform: 'none', fontWeight: 600 },
  },
  components: {
    MuiCard: {
      styleOverrides: { root: { transition: 'box-shadow .2s', '&:hover': { boxShadow: '0 4px 16px rgba(0,0,0,.08)' } } },
    },
  },
});

export default tema;
