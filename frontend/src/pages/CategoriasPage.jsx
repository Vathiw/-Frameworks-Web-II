import { useState } from 'react';
import {
  Box,
  Button,
  IconButton,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { categoriasApi } from '../api/services';
import { mensagemDeErro } from '../api/http';
import { useApi } from '../hooks/useApi';
import { useNotificacao } from '../contexts/NotificacaoContext';
import { Carregando, MensagemErro, Vazio } from '../components/Feedback';
import CategoriaDialog from '../components/CategoriaDialog';
import ConfirmarExclusao from '../components/ConfirmarExclusao';

/** CRUD de categorias em uma tabela com diálogos de criação/edição. */
export default function CategoriasPage() {
  const notificar = useNotificacao();
  const { dados, carregando, erro, recarregar } = useApi(() => categoriasApi.listar(), []);
  const [editando, setEditando] = useState(null); // null = fechado, {} = nova, {id..} = edição
  const [paraExcluir, setParaExcluir] = useState(null);
  const [excluindo, setExcluindo] = useState(false);

  const salvar = async (valores) => {
    if (editando.id) {
      await categoriasApi.atualizar(editando.id, valores);
      notificar('Categoria atualizada');
    } else {
      await categoriasApi.criar(valores);
      notificar('Categoria criada');
    }
    setEditando(null);
    recarregar();
  };

  const excluir = async () => {
    setExcluindo(true);
    try {
      await categoriasApi.excluir(paraExcluir.id);
      notificar(`Categoria "${paraExcluir.nome}" excluída`);
      recarregar();
    } catch (e) {
      // Ex.: 409 quando a categoria ainda possui livros vinculados.
      notificar(mensagemDeErro(e), 'error');
    } finally {
      setExcluindo(false);
      setParaExcluir(null);
    }
  };

  return (
    <>
      <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 700 }}>
            Categorias
          </Typography>
          <Typography color="text.secondary">Organize o acervo por gênero ou assunto</Typography>
        </Box>
        <Button variant="contained" startIcon={<AddIcon />} onClick={() => setEditando({})}>
          Nova categoria
        </Button>
      </Stack>

      {carregando && <Carregando texto="Carregando categorias..." />}
      {!carregando && erro && <MensagemErro mensagem={erro} aoTentarNovamente={recarregar} />}
      {!carregando && !erro && dados?.length === 0 && (
        <Vazio titulo="Nenhuma categoria cadastrada" descricao="Crie a primeira categoria para começar." />
      )}
      {!carregando && !erro && dados?.length > 0 && (
        <TableContainer component={Paper} variant="outlined">
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Nome</TableCell>
                <TableCell sx={{ display: { xs: 'none', sm: 'table-cell' } }}>Descrição</TableCell>
                <TableCell align="center">Livros</TableCell>
                <TableCell align="right">Ações</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {dados.map((c) => (
                <TableRow key={c.id} hover>
                  <TableCell sx={{ fontWeight: 600 }}>{c.nome}</TableCell>
                  <TableCell sx={{ display: { xs: 'none', sm: 'table-cell' }, color: 'text.secondary' }}>
                    {c.descricao || '—'}
                  </TableCell>
                  <TableCell align="center">{c.totalLivros}</TableCell>
                  <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
                    <Tooltip title="Editar">
                      <IconButton onClick={() => setEditando(c)} aria-label={`Editar ${c.nome}`}>
                        <EditIcon />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Excluir">
                      <IconButton color="error" onClick={() => setParaExcluir(c)} aria-label={`Excluir ${c.nome}`}>
                        <DeleteIcon />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {editando && (
        <CategoriaDialog key={editando.id ?? 'nova'} categoria={editando} aoSalvar={salvar} aoFechar={() => setEditando(null)} />
      )}

      <ConfirmarExclusao
        aberto={!!paraExcluir}
        titulo="Excluir categoria?"
        descricao={`A categoria "${paraExcluir?.nome}" será removida. Categorias com livros vinculados não podem ser excluídas.`}
        excluindo={excluindo}
        aoConfirmar={excluir}
        aoCancelar={() => setParaExcluir(null)}
      />
    </>
  );
}
