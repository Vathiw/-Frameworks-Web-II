import { createContext, useCallback, useContext, useState } from 'react';
import { Alert, Snackbar } from '@mui/material';

const NotificacaoContext = createContext(() => {});

/** Exibe mensagens rápidas (snackbar) de sucesso ou erro em qualquer tela. */
export function NotificacaoProvider({ children }) {
  const [notificacao, setNotificacao] = useState(null);

  const notificar = useCallback((mensagem, tipo = 'success') => {
    setNotificacao({ mensagem, tipo, chave: Date.now() });
  }, []);

  const fechar = (_, motivo) => {
    if (motivo !== 'clickaway') setNotificacao(null);
  };

  return (
    <NotificacaoContext.Provider value={notificar}>
      {children}
      <Snackbar
        key={notificacao?.chave}
        open={!!notificacao}
        autoHideDuration={4000}
        onClose={fechar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        {notificacao ? (
          <Alert onClose={fechar} severity={notificacao.tipo} variant="filled" sx={{ width: '100%' }}>
            {notificacao.mensagem}
          </Alert>
        ) : undefined}
      </Snackbar>
    </NotificacaoContext.Provider>
  );
}

export function useNotificacao() {
  return useContext(NotificacaoContext);
}
