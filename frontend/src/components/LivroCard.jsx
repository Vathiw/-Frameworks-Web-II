import { Card, CardActionArea, CardActions, CardContent, Chip, IconButton, Stack, Tooltip, Typography } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { Link as RouterLink } from 'react-router-dom';

/** Card de um livro na listagem. */
export default function LivroCard({ livro, aoExcluir }) {
  const disponivel = livro.quantidadeDisponivel > 0;

  return (
    <Card variant="outlined" sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardActionArea component={RouterLink} to={`/livros/${livro.id}`} sx={{ flexGrow: 1, alignItems: 'stretch' }}>
        <CardContent>
          <Stack direction="row" spacing={1} sx={{ mb: 1.5 }}>
            <Chip label={livro.categoriaNome} size="small" color="primary" variant="outlined" />
            <Chip
              label={disponivel ? `${livro.quantidadeDisponivel} disponível(is)` : 'Indisponível'}
              size="small"
              color={disponivel ? 'success' : 'default'}
            />
          </Stack>
          <Typography variant="h6" sx={{ lineHeight: 1.3 }} gutterBottom>
            {livro.titulo}
          </Typography>
          <Typography color="text.secondary">
            {livro.autor}
            {livro.anoPublicacao ? ` · ${livro.anoPublicacao}` : ''}
          </Typography>
        </CardContent>
      </CardActionArea>
      <CardActions sx={{ justifyContent: 'flex-end' }}>
        <Tooltip title="Editar">
          <IconButton component={RouterLink} to={`/livros/${livro.id}/editar`} aria-label={`Editar ${livro.titulo}`}>
            <EditIcon />
          </IconButton>
        </Tooltip>
        <Tooltip title="Excluir">
          <IconButton color="error" onClick={() => aoExcluir(livro)} aria-label={`Excluir ${livro.titulo}`}>
            <DeleteIcon />
          </IconButton>
        </Tooltip>
      </CardActions>
    </Card>
  );
}
