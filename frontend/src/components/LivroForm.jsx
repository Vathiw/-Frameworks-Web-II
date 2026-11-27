import { useState } from 'react';
import { Box, Button, CircularProgress, MenuItem, Stack, TextField } from '@mui/material';

const VAZIO = {
  titulo: '',
  autor: '',
  isbn: '',
  anoPublicacao: '',
  quantidadeDisponivel: 1,
  sinopse: '',
  categoriaId: '',
};

/**
 * Formulário de livro usado tanto no cadastro quanto na edição.
 * "errosCampos" recebe os erros de validação devolvidos pela API (campo -> mensagem).
 */
export default function LivroForm({ inicial, categorias, salvando, errosCampos = {}, aoSalvar, aoCancelar }) {
  const [form, setForm] = useState(() => ({ ...VAZIO, ...inicial }));
  const [editados, setEditados] = useState({});

  const alterar = (campo) => (e) => {
    setForm((f) => ({ ...f, [campo]: e.target.value }));
    setEditados((ed) => ({ ...ed, [campo]: true }));
  };

  // Ao receber novos erros da API, volta a exibi-los em todos os campos.
  const [errosAtuais, setErrosAtuais] = useState(errosCampos);
  if (errosAtuais !== errosCampos) {
    setErrosAtuais(errosCampos);
    setEditados({});
  }
  const erroDo = (campo) => (editados[campo] ? undefined : errosCampos[campo]);

  const enviar = (e) => {
    e.preventDefault();
    aoSalvar({
      ...form,
      anoPublicacao: form.anoPublicacao === '' ? null : Number(form.anoPublicacao),
      quantidadeDisponivel: Number(form.quantidadeDisponivel),
      categoriaId: form.categoriaId === '' ? null : Number(form.categoriaId),
    });
  };

  const props = (campo) => ({
    value: form[campo] ?? '',
    onChange: alterar(campo),
    error: !!erroDo(campo),
    helperText: erroDo(campo),
    fullWidth: true,
    disabled: salvando,
  });

  return (
    <Box component="form" onSubmit={enviar} noValidate>
      <Stack spacing={2.5}>
        <TextField label="Título" required autoFocus {...props('titulo')} />
        <TextField label="Autor" required {...props('autor')} />
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <TextField label="ISBN" required placeholder="978-85-7608-267-5" {...props('isbn')} />
          <TextField label="Ano de publicação" type="number" {...props('anoPublicacao')} />
          <TextField label="Quantidade disponível" type="number" required {...props('quantidadeDisponivel')} />
        </Stack>
        <TextField select label="Categoria" required {...props('categoriaId')}>
          {categorias.map((c) => (
            <MenuItem key={c.id} value={c.id}>
              {c.nome}
            </MenuItem>
          ))}
        </TextField>
        <TextField label="Sinopse" multiline minRows={3} {...props('sinopse')} />
        <Stack direction="row" spacing={2} sx={{ justifyContent: 'flex-end' }}>
          <Button onClick={aoCancelar} disabled={salvando}>
            Cancelar
          </Button>
          <Button
            type="submit"
            variant="contained"
            disabled={salvando}
            startIcon={salvando ? <CircularProgress size={16} color="inherit" /> : null}
          >
            {salvando ? 'Salvando...' : 'Salvar'}
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
}
