import { useState } from 'react';
import { Alert, Box, Button, CircularProgress, Link, Paper, Stack, TextField, Typography } from '@mui/material';
import LocalLibraryIcon from '@mui/icons-material/LocalLibrary';
import { Link as RouterLink, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { mensagemDeErro } from '../api/http';

/**
 * Tela de Login e de Cadastro (o mesmo componente, controlado por "modo").
 */
export default function AuthPage({ modo }) {
  const cadastro = modo === 'cadastro';
  const { autenticado, login, registrar, sessaoExpirada } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState(null);

  if (autenticado) {
    return <Navigate to={location.state?.de ?? '/livros'} replace />;
  }

  const enviar = async (e) => {
    e.preventDefault();
    setEnviando(true);
    setErro(null);
    try {
      if (cadastro) {
        await registrar(nome, email, senha);
      } else {
        await login(email, senha);
      }
      navigate(location.state?.de ?? '/livros', { replace: true });
    } catch (err) {
      setErro(mensagemDeErro(err));
      setEnviando(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        px: 2,
        background: 'linear-gradient(135deg, #1e3a5f 0%, #2f6690 100%)',
      }}
    >
      <Paper elevation={6} sx={{ p: { xs: 3, sm: 5 }, width: '100%', maxWidth: 420 }}>
        <Stack spacing={1} sx={{ alignItems: 'center', mb: 3 }}>
          <LocalLibraryIcon color="primary" sx={{ fontSize: 48 }} />
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            {cadastro ? 'Criar conta' : 'Entrar na Biblioteca'}
          </Typography>
          <Typography color="text.secondary" variant="body2">
            {cadastro ? 'Cadastre-se para gerenciar o acervo' : 'Acesse com seu e-mail e senha'}
          </Typography>
        </Stack>

        <Box component="form" onSubmit={enviar} noValidate>
          <Stack spacing={2}>
            {sessaoExpirada && !erro && (
              <Alert severity="warning">Sua sessão expirou. Faça login novamente.</Alert>
            )}
            {erro && <Alert severity="error">{erro}</Alert>}
            {cadastro && (
              <TextField
                label="Nome"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                required
                autoFocus
                disabled={enviando}
              />
            )}
            <TextField
              label="E-mail"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoFocus={!cadastro}
              autoComplete="email"
              disabled={enviando}
            />
            <TextField
              label="Senha"
              type="password"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              required
              autoComplete={cadastro ? 'new-password' : 'current-password'}
              helperText={cadastro ? 'Mínimo de 6 caracteres' : undefined}
              disabled={enviando}
            />
            <Button
              type="submit"
              variant="contained"
              size="large"
              disabled={enviando}
              startIcon={enviando ? <CircularProgress size={18} color="inherit" /> : null}
            >
              {enviando ? 'Aguarde...' : cadastro ? 'Cadastrar' : 'Entrar'}
            </Button>
          </Stack>
        </Box>

        <Typography variant="body2" sx={{ mt: 3, textAlign: 'center' }}>
          {cadastro ? 'Já tem conta? ' : 'Ainda não tem conta? '}
          <Link component={RouterLink} to={cadastro ? '/login' : '/cadastro'}>
            {cadastro ? 'Entrar' : 'Cadastre-se'}
          </Link>
        </Typography>
      </Paper>
    </Box>
  );
}
