import { Button } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { Vazio } from '../components/Feedback';

export default function NaoEncontradoPage() {
  return (
    <Vazio
      titulo="Página não encontrada"
      descricao="O endereço acessado não existe."
      acao={
        <Button component={RouterLink} to="/livros" variant="contained">
          Ir para o acervo
        </Button>
      }
    />
  );
}
