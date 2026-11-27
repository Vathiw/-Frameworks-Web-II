import axios from 'axios';

const TOKEN_KEY = 'biblioteca.token';
const USER_KEY = 'biblioteca.usuario';

export const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8080';

/** Instância do Axios usada por todos os serviços. */
const http = axios.create({
  baseURL: API_URL,
  timeout: 15000,
});

// Envia o token JWT no cabeçalho Authorization de toda requisição.
http.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Se a API responder 401 numa rota protegida, o token expirou/é inválido:
// limpa a sessão e avisa o AuthContext para redirecionar ao login.
http.interceptors.response.use(
  (response) => response,
  (error) => {
    const url = error.config?.url ?? '';
    if (error.response?.status === 401 && !url.startsWith('/auth/')) {
      limparSessao();
      window.dispatchEvent(new Event('auth:expirada'));
    }
    return Promise.reject(error);
  },
);

/** Extrai uma mensagem amigável de um erro do Axios. */
export function mensagemDeErro(error) {
  if (error.response?.data?.mensagem) return error.response.data.mensagem;
  if (error.code === 'ECONNABORTED') return 'O servidor demorou para responder. Tente novamente.';
  if (!error.response) return 'Não foi possível conectar à API. Verifique se o backend está rodando.';
  return `Erro inesperado (${error.response.status}).`;
}

export function salvarSessao({ token, nome, email }) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify({ nome, email }));
}

export function lerSessao() {
  const token = localStorage.getItem(TOKEN_KEY);
  const usuario = localStorage.getItem(USER_KEY);
  if (!token || !usuario) return null;
  try {
    return { token, ...JSON.parse(usuario) };
  } catch {
    return null;
  }
}

export function limparSessao() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

export default http;
