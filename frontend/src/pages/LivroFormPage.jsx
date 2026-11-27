import { useState } from 'react';
import { Alert, Button, Paper, Typography } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { Link as RouterLink, useNavigate, useParams } from 'react-router-dom';
import { categoriasApi, livrosApi } from '../api/services';
import { mensagemDeErro } from '../api/http';
import { useApi } from '../hooks/useApi';
import { useNotificacao } from '../contexts/NotificacaoContext';
import { Carregando, MensagemErro } from '../components/Feedback';
import LivroForm from '../components/LivroForm';

/** Página de cadastro (/livros/novo) e edição (/livros/:id/editar) de livro. */
export default function LivroFormPage() {
  const { id } = useParams();
  const editando = !!id;
  const navigate = useNavigate();
  const notificar = useNotificacao();

  const categorias = useApi(() => categoriasApi.listar(), []);
  const livro = useApi(() => (editando ? livrosApi.buscar(id) : Promise.resolve(null)), [id]);

  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState(null);
  const [errosCampos, setErrosCampos] = useState({});

  const salvar = async (dados) => {
    setSalvando(true);
    setErro(null);
    setErrosCampos({});
    try {
      const salvo = editando ? await livrosApi.atualizar(id, dados) : await livrosApi.criar(dados);
      notificar(editando ? 'Livro atualizado com sucesso' : 'Livro cadastrado com sucesso');
      navigate(`/livros/${salvo.id}`);
    } catch (e) {
      setErro(mensagemDeErro(e));
      setErrosCampos(e.response?.data?.campos ?? {});
      setSalvando(false);
    }
  };

  const carregando = categorias.carregando || livro.carregando;
  const erroCarga = categorias.erro || livro.erro;

  return (
    <>
      <Button component={RouterLink} to={editando ? `/livros/${id}` : '/livros'} startIcon={<ArrowBackIcon />} sx={{ mb: 2 }}>
        Voltar
      </Button>
      <Paper variant="outlined" sx={{ p: { xs: 3, md: 4 }, maxWidth: 760, mx: 'auto' }}>
        <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
          {editando ? 'Editar livro' : 'Novo livro'}
        </Typography>

        {carregando && <Carregando />}
        {!carregando && erroCarga && (
          <MensagemErro
            mensagem={erroCarga}
            aoTentarNovamente={() => {
              categorias.recarregar();
              livro.recarregar();
            }}
          />
        )}
        {!carregando && !erroCarga && categorias.dados?.length === 0 && (
          <Alert severity="info">
            Cadastre uma categoria antes de adicionar livros.{' '}
            <Button component={RouterLink} to="/categorias" size="small">
              Ir para categorias
            </Button>
          </Alert>
        )}
        {!carregando && !erroCarga && categorias.dados?.length > 0 && (
          <>
            {erro && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {erro}
              </Alert>
            )}
            <LivroForm
              key={livro.dados?.id ?? 'novo'}
              inicial={livro.dados ?? undefined}
              categorias={categorias.dados}
              salvando={salvando}
              errosCampos={errosCampos}
              aoSalvar={salvar}
              aoCancelar={() => navigate(-1)}
            />
          </>
        )}
      </Paper>
    </>
  );
}
