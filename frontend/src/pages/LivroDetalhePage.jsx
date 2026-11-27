import { useState } from 'react';
import { Box, Button, Chip, Divider, Paper, Stack, Typography } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { Link as RouterLink, useNavigate, useParams } from 'react-router-dom';
import { livrosApi } from '../api/services';
import { mensagemDeErro } from '../api/http';
import { useApi } from '../hooks/useApi';
import { useNotificacao } from '../contexts/NotificacaoContext';
import { Carregando, MensagemErro } from '../components/Feedback';
import ConfirmarExclusao from '../components/ConfirmarExclusao';

function Info({ rotulo, valor }) {
  return (
    <Box>
      <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'uppercase', letterSpacing: 0.5 }}>
        {rotulo}
      </Typography>
      <Typography>{valor ?? '—'}</Typography>
    </Box>
  );
}

/** Página de detalhes de um livro. */
export default function LivroDetalhePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const notificar = useNotificacao();
  const { dados: livro, carregando, erro, recarregar } = useApi(() => livrosApi.buscar(id), [id]);
  const [confirmando, setConfirmando] = useState(false);
  const [excluindo, setExcluindo] = useState(false);

  const excluir = async () => {
    setExcluindo(true);
    try {
      await livrosApi.excluir(id);
      notificar(`"${livro.titulo}" excluído`);
      navigate('/livros');
    } catch (e) {
      notificar(mensagemDeErro(e), 'error');
      setExcluindo(false);
      setConfirmando(false);
    }
  };

  return (
    <>
      <Button component={RouterLink} to="/livros" startIcon={<ArrowBackIcon />} sx={{ mb: 2 }}>
        Voltar para o acervo
      </Button>

      {carregando && <Carregando />}
      {!carregando && erro && <MensagemErro mensagem={erro} aoTentarNovamente={recarregar} />}
      {!carregando && livro && (
        <Paper variant="outlined" sx={{ p: { xs: 3, md: 4 } }}>
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={2}
            sx={{ justifyContent: 'space-between', alignItems: { sm: 'flex-start' } }}
          >
            <Box>
              <Chip label={livro.categoriaNome} color="primary" size="small" sx={{ mb: 1 }} />
              <Typography variant="h4" sx={{ fontWeight: 700 }}>
                {livro.titulo}
              </Typography>
              <Typography variant="h6" color="text.secondary">
                {livro.autor}
              </Typography>
            </Box>
            <Stack direction="row" spacing={1}>
              <Button component={RouterLink} to={`/livros/${livro.id}/editar`} variant="outlined" startIcon={<EditIcon />}>
                Editar
              </Button>
              <Button color="error" variant="outlined" startIcon={<DeleteIcon />} onClick={() => setConfirmando(true)}>
                Excluir
              </Button>
            </Stack>
          </Stack>

          <Divider sx={{ my: 3 }} />

          <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, 1fr)' } }}>
            <Info rotulo="ISBN" valor={livro.isbn} />
            <Info rotulo="Ano" valor={livro.anoPublicacao} />
            <Info rotulo="Disponíveis" valor={livro.quantidadeDisponivel} />
            <Info rotulo="Categoria" valor={livro.categoriaNome} />
          </Box>

          <Typography variant="h6" sx={{ mt: 4, mb: 1 }}>
            Sinopse
          </Typography>
          <Typography color={livro.sinopse ? 'text.primary' : 'text.secondary'} sx={{ whiteSpace: 'pre-line' }}>
            {livro.sinopse || 'Sem sinopse cadastrada.'}
          </Typography>
        </Paper>
      )}

      <ConfirmarExclusao
        aberto={confirmando}
        titulo="Excluir livro?"
        descricao={`O livro "${livro?.titulo}" será removido permanentemente.`}
        excluindo={excluindo}
        aoConfirmar={excluir}
        aoCancelar={() => setConfirmando(false)}
      />
    </>
  );
}
