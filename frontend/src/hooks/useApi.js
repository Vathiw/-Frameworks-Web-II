import { useCallback, useEffect, useState } from 'react';
import { mensagemDeErro } from '../api/http';

/**
 * Hook genérico para carregar dados da API.
 * Controla os estados de carregamento (loading), erro e dados,
 * e expõe "recarregar" para buscar novamente.
 *
 * @param {() => Promise<any>} funcao função que faz a requisição
 * @param {any[]} deps dependências que disparam um novo carregamento
 */
export function useApi(funcao, deps = []) {
  const [dados, setDados] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const executar = useCallback(funcao, deps);

  const recarregar = useCallback(async () => {
    setCarregando(true);
    setErro(null);
    try {
      setDados(await executar());
    } catch (e) {
      setErro(mensagemDeErro(e));
    } finally {
      setCarregando(false);
    }
  }, [executar]);

  useEffect(() => {
    recarregar();
  }, [recarregar]);

  return { dados, carregando, erro, recarregar };
}
