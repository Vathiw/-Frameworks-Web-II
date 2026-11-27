import http from './http';

/** Chamadas aos endpoints públicos de autenticação. */
export const authApi = {
  login: (email, senha) => http.post('/auth/login', { email, senha }).then((r) => r.data),
  registrar: (nome, email, senha) =>
    http.post('/auth/register', { nome, email, senha }).then((r) => r.data),
};

/** CRUD de livros (/api/livros). */
export const livrosApi = {
  listar: (filtros = {}) => http.get('/api/livros', { params: filtros }).then((r) => r.data),
  buscar: (id) => http.get(`/api/livros/${id}`).then((r) => r.data),
  criar: (livro) => http.post('/api/livros', livro).then((r) => r.data),
  atualizar: (id, livro) => http.put(`/api/livros/${id}`, livro).then((r) => r.data),
  excluir: (id) => http.delete(`/api/livros/${id}`),
};

/** CRUD de categorias (/api/categorias). */
export const categoriasApi = {
  listar: () => http.get('/api/categorias').then((r) => r.data),
  criar: (categoria) => http.post('/api/categorias', categoria).then((r) => r.data),
  atualizar: (id, categoria) => http.put(`/api/categorias/${id}`, categoria).then((r) => r.data),
  excluir: (id) => http.delete(`/api/categorias/${id}`),
};
