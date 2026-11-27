import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { authApi } from '../api/services';
import { lerSessao, limparSessao, salvarSessao } from '../api/http';

const AuthContext = createContext(null);

/** Mantém o usuário logado e expõe login, registro e logout para toda a aplicação. */
export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(() => lerSessao());
  const [sessaoExpirada, setSessaoExpirada] = useState(false);

  const login = useCallback(async (email, senha) => {
    const resposta = await authApi.login(email, senha);
    salvarSessao(resposta);
    setUsuario(lerSessao());
    setSessaoExpirada(false);
  }, []);

  const registrar = useCallback(async (nome, email, senha) => {
    const resposta = await authApi.registrar(nome, email, senha);
    salvarSessao(resposta);
    setUsuario(lerSessao());
    setSessaoExpirada(false);
  }, []);

  const logout = useCallback(() => {
    limparSessao();
    setUsuario(null);
  }, []);

  // O interceptor do Axios dispara este evento quando a API responde 401.
  useEffect(() => {
    const aoExpirar = () => {
      setUsuario(null);
      setSessaoExpirada(true);
    };
    window.addEventListener('auth:expirada', aoExpirar);
    return () => window.removeEventListener('auth:expirada', aoExpirar);
  }, []);

  const valor = useMemo(
    () => ({ usuario, autenticado: !!usuario, sessaoExpirada, login, registrar, logout }),
    [usuario, sessaoExpirada, login, registrar, logout],
  );

  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
