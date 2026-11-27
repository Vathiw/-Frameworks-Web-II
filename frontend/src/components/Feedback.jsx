import { Alert, Box, Button, CircularProgress, Typography } from '@mui/material';

/** Indicador de carregamento exibido durante as requisições. */
export function Carregando({ texto = 'Carregando...' }) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, py: 8 }}>
      <CircularProgress />
      <Typography color="text.secondary">{texto}</Typography>
    </Box>
  );
}

/** Mensagem de erro vinda da API, com botão opcional para tentar novamente. */
export function MensagemErro({ mensagem, aoTentarNovamente }) {
  return (
    <Alert
      severity="error"
      sx={{ my: 2 }}
      action={
        aoTentarNovamente && (
          <Button color="inherit" size="small" onClick={aoTentarNovamente}>
            Tentar novamente
          </Button>
        )
      }
    >
      {mensagem}
    </Alert>
  );
}

/** Estado vazio (lista sem itens). */
export function Vazio({ titulo, descricao, acao }) {
  return (
    <Box sx={{ textAlign: 'center', py: 8, color: 'text.secondary' }}>
      <Typography variant="h6" gutterBottom>
        {titulo}
      </Typography>
      {descricao && <Typography sx={{ mb: 2 }}>{descricao}</Typography>}
      {acao}
    </Box>
  );
}
