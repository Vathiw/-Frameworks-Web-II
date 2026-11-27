import { useState } from 'react';
import {
  Alert,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  TextField,
} from '@mui/material';
import { mensagemDeErro } from '../api/http';

/** Diálogo para criar ou editar uma categoria. */
export default function CategoriaDialog({ categoria, aoSalvar, aoFechar }) {
  const editando = !!categoria?.id;
  const [nome, setNome] = useState(categoria?.nome ?? '');
  const [descricao, setDescricao] = useState(categoria?.descricao ?? '');
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState(null);

  const enviar = async (e) => {
    e.preventDefault();
    setSalvando(true);
    setErro(null);
    try {
      await aoSalvar({ nome, descricao });
    } catch (err) {
      setErro(mensagemDeErro(err));
      setSalvando(false);
    }
  };

  return (
    <Dialog open onClose={salvando ? undefined : aoFechar} fullWidth maxWidth="sm">
      <form onSubmit={enviar} noValidate>
        <DialogTitle>{editando ? 'Editar categoria' : 'Nova categoria'}</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ pt: 1 }}>
            {erro && <Alert severity="error">{erro}</Alert>}
            <TextField
              label="Nome"
              required
              autoFocus
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              disabled={salvando}
            />
            <TextField
              label="Descrição"
              multiline
              minRows={2}
              value={descricao}
              onChange={(e) => setDescricao(e.target.value)}
              disabled={salvando}
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={aoFechar} disabled={salvando}>
            Cancelar
          </Button>
          <Button
            type="submit"
            variant="contained"
            disabled={salvando}
            startIcon={salvando ? <CircularProgress size={16} color="inherit" /> : null}
          >
            Salvar
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
