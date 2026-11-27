import { useEffect, useState } from 'react';
import { Box, Button, InputAdornment, MenuItem, Stack, TextField, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';
import { Link as RouterLink } from 'react-router-dom';
import { categoriasApi, livrosApi } from '../api/services';
import { mensagemDeErro } from '../api/http';
import { useApi } from '../hooks/useApi';
import { useNotificacao } from '../contexts/NotificacaoContext';
import { Carregando, MensagemErro, Vazio } from '../components/Feedback';
import LivroCard from '../components/LivroCard';
import ConfirmarExclusao from '../components/ConfirmarExclusao';

/** Página inicial: lista os livros com busca e filtro por categoria. */
export default function LivrosPage() {
  const notificar = useNotificacao();
  const [texto, setTexto] = useState('');
  const [busca, setBusca] = useState('');
  const [categoriaId, setCategoriaId] = useState('');
  const [paraExcluir, setParaExcluir] = useState(null);
  const [excluindo, setExcluindo] = useState(false);

  // Espera o usuário parar de digitar (400 ms) antes de buscar na API.
  useEffect(() => {
    const t = setTimeout(() => setBusca(texto), 400);
    return () => clearTimeout(t);
  }, [texto]);

  const livros = useApi(
    () => livrosApi.listar({ busca: busca || undefined, categoriaId: categoriaId || undefined }),
    [busca, categoriaId],
  );
  const categorias = useApi(() => categoriasApi.listar(), []);

  const confirmarExclusao = async () => {
    setExcluindo(true);
    try {
      await livrosApi.excluir(paraExcluir.id);
      notificar(`"${paraExcluir.titulo}" excluído`);
      setParaExcluir(null);
      livros.recarregar();
    } catch (e) {
      notificar(mensagemDeErro(e), 'error');
    } finally {
      setExcluindo(false);
    }
  };

  const filtrando = !!busca || !!categoriaId;

  return (
    <>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        sx={{ justifyContent: 'space-between', alignItems: { sm: 'center' }, mb: 3 }}
      >
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 700 }}>
            Acervo
          </Typography>
          <Typography color="text.secondary">
            {livros.dados ? `${livros.dados.length} livro(s)` : 'Livros cadastrados'}
          </Typography>
        </Box>
        <Button component={RouterLink} to="/livros/novo" variant="contained" startIcon={<AddIcon />}>
          Novo livro
        </Button>
      </Stack>

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 3 }}>
        <TextField
          placeholder="Buscar por título ou autor"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          fullWidth
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            },
          }}
        />
        <TextField
          select
          label="Categoria"
          value={categoriaId}
          onChange={(e) => setCategoriaId(e.target.value)}
          sx={{ minWidth: 220 }}
        >
          <MenuItem value="">Todas</MenuItem>
          {(categorias.dados ?? []).map((c) => (
            <MenuItem key={c.id} value={c.id}>
              {c.nome}
            </MenuItem>
          ))}
        </TextField>
      </Stack>

      {livros.carregando && <Carregando texto="Carregando livros..." />}
      {!livros.carregando && livros.erro && (
        <MensagemErro mensagem={livros.erro} aoTentarNovamente={livros.recarregar} />
      )}
      {!livros.carregando && !livros.erro && livros.dados?.length === 0 && (
        <Vazio
          titulo={filtrando ? 'Nenhum livro encontrado' : 'Nenhum livro cadastrado'}
          descricao={filtrando ? 'Tente outro termo ou categoria.' : 'Comece cadastrando o primeiro livro do acervo.'}
        />
      )}
      {!livros.carregando && !livros.erro && livros.dados?.length > 0 && (
        <Box
          sx={{
            display: 'grid',
            gap: 2,
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
          }}
        >
          {livros.dados.map((l) => (
            <LivroCard key={l.id} livro={l} aoExcluir={setParaExcluir} />
          ))}
        </Box>
      )}

      <ConfirmarExclusao
        aberto={!!paraExcluir}
        titulo="Excluir livro?"
        descricao={`O livro "${paraExcluir?.titulo}" será removido permanentemente.`}
        excluindo={excluindo}
        aoConfirmar={confirmarExclusao}
        aoCancelar={() => setParaExcluir(null)}
      />
    </>
  );
}
