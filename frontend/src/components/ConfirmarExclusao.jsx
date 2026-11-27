import { Button, CircularProgress, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from '@mui/material';

/** Diálogo de confirmação reutilizado para excluir livros e categorias. */
export default function ConfirmarExclusao({ aberto, titulo, descricao, excluindo, aoConfirmar, aoCancelar }) {
  return (
    <Dialog open={aberto} onClose={excluindo ? undefined : aoCancelar}>
      <DialogTitle>{titulo}</DialogTitle>
      <DialogContent>
        <DialogContentText>{descricao}</DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={aoCancelar} disabled={excluindo}>
          Cancelar
        </Button>
        <Button
          color="error"
          variant="contained"
          onClick={aoConfirmar}
          disabled={excluindo}
          startIcon={excluindo ? <CircularProgress size={16} color="inherit" /> : null}
        >
          Excluir
        </Button>
      </DialogActions>
    </Dialog>
  );
}
