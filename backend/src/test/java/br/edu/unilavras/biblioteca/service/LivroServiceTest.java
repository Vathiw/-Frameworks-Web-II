package br.edu.unilavras.biblioteca.service;

import br.edu.unilavras.biblioteca.dto.LivroRequest;
import br.edu.unilavras.biblioteca.exception.RecursoNaoEncontradoException;
import br.edu.unilavras.biblioteca.exception.RegraNegocioException;
import br.edu.unilavras.biblioteca.model.Categoria;
import br.edu.unilavras.biblioteca.model.Livro;
import br.edu.unilavras.biblioteca.repository.LivroRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class LivroServiceTest {

    @Mock
    LivroRepository livroRepository;

    @Mock
    CategoriaService categoriaService;

    @InjectMocks
    LivroService service;

    private LivroRequest request(String isbn) {
        return new LivroRequest("Código Limpo", "Robert C. Martin", isbn, 2008, 2, null, 1L);
    }

    @Test
    void criarNormalizaIsbnEVinculaCategoria() {
        Categoria categoria = new Categoria("Tecnologia", null);
        categoria.setId(1L);
        when(livroRepository.existsByIsbn("9788576082675")).thenReturn(false);
        when(categoriaService.buscarEntidade(1L)).thenReturn(categoria);
        when(livroRepository.save(any(Livro.class))).thenAnswer(inv -> inv.getArgument(0));

        var resposta = service.criar(request("978-85-7608-267-5"));

        assertThat(resposta.isbn()).isEqualTo("9788576082675");
        assertThat(resposta.categoriaNome()).isEqualTo("Tecnologia");
    }

    @Test
    void criarComIsbnDuplicadoLancaConflito() {
        when(livroRepository.existsByIsbn("9788576082675")).thenReturn(true);

        assertThatThrownBy(() -> service.criar(request("9788576082675")))
                .isInstanceOf(RegraNegocioException.class)
                .hasMessageContaining("ISBN");
        verify(livroRepository, never()).save(any());
    }

    @Test
    void excluirLivroInexistenteLancaNaoEncontrado() {
        when(livroRepository.findById(99L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> service.excluir(99L))
                .isInstanceOf(RecursoNaoEncontradoException.class);
    }
}
