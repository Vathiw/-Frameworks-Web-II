import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import RotaProtegida from './components/RotaProtegida';
import AuthPage from './pages/AuthPage';
import LivrosPage from './pages/LivrosPage';
import LivroDetalhePage from './pages/LivroDetalhePage';
import LivroFormPage from './pages/LivroFormPage';
import CategoriasPage from './pages/CategoriasPage';
import NaoEncontradoPage from './pages/NaoEncontradoPage';

/** Definição das rotas da aplicação (React Router). */
export default function App() {
  return (
    <Routes>
      {/* Rotas públicas */}
      <Route path="/login" element={<AuthPage modo="login" />} />
      <Route path="/cadastro" element={<AuthPage modo="cadastro" />} />

      {/* Rotas protegidas: exigem login (token JWT) */}
      <Route element={<RotaProtegida />}>
        <Route element={<Layout />}>
          <Route path="/" element={<Navigate to="/livros" replace />} />
          <Route path="/livros" element={<LivrosPage />} />
          <Route path="/livros/novo" element={<LivroFormPage />} />
          <Route path="/livros/:id" element={<LivroDetalhePage />} />
          <Route path="/livros/:id/editar" element={<LivroFormPage />} />
          <Route path="/categorias" element={<CategoriasPage />} />
          <Route path="*" element={<NaoEncontradoPage />} />
        </Route>
      </Route>
    </Routes>
  );
}
