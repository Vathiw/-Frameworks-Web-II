package br.edu.unilavras.biblioteca.service;

import br.edu.unilavras.biblioteca.dto.CategoriaRequest;
import br.edu.unilavras.biblioteca.dto.CategoriaResponse;
import br.edu.unilavras.biblioteca.exception.RecursoNaoEncontradoException;
import br.edu.unilavras.biblioteca.exception.RegraNegocioException;
import br.edu.unilavras.biblioteca.model.Categoria;
import br.edu.unilavras.biblioteca.repository.CategoriaRepository;
import br.edu.unilavras.biblioteca.repository.LivroRepository;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class CategoriaService {

    private final CategoriaRepository categoriaRepository;
    private final LivroRepository livroRepository;

    public CategoriaService(CategoriaRepository categoriaRepository, LivroRepository livroRepository) {
        this.categoriaRepository = categoriaRepository;
        this.livroRepository = livroRepository;
    }

    @Transactional(readOnly = true)
    public List<CategoriaResponse> listar() {
        return categoriaRepository.findAll(Sort.by("nome")).stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public CategoriaResponse buscarPorId(Long id) {
        return toResponse(buscarEntidade(id));
    }

    @Transactional
    public CategoriaResponse criar(CategoriaRequest req) {
        String nome = req.nome().trim();
        if (categoriaRepository.existsByNomeIgnoreCase(nome)) {
            throw new RegraNegocioException("Já existe uma categoria com o nome \"" + nome + "\"");
        }
        Categoria salva = categoriaRepository.save(new Categoria(nome, req.descricao()));
        return toResponse(salva);
    }

    @Transactional
    public CategoriaResponse atualizar(Long id, CategoriaRequest req) {
        Categoria categoria = buscarEntidade(id);
        String nome = req.nome().trim();
        if (categoriaRepository.existsByNomeIgnoreCaseAndIdNot(nome, id)) {
            throw new RegraNegocioException("Já existe uma categoria com o nome \"" + nome + "\"");
        }
        categoria.setNome(nome);
        categoria.setDescricao(req.descricao());
        return toResponse(categoria);
    }

    @Transactional
    public void excluir(Long id) {
        Categoria categoria = buscarEntidade(id);
        long livros = livroRepository.countByCategoriaId(id);
        if (livros > 0) {
            throw new RegraNegocioException(
                    "Não é possível excluir: a categoria possui " + livros + " livro(s) vinculado(s)");
        }
        categoriaRepository.delete(categoria);
    }

    /** Usado também pelo LivroService para validar a categoria informada. */
    @Transactional(readOnly = true)
    public Categoria buscarEntidade(Long id) {
        return categoriaRepository.findById(id)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Categoria " + id + " não encontrada"));
    }

    private CategoriaResponse toResponse(Categoria c) {
        return CategoriaResponse.from(c, livroRepository.countByCategoriaId(c.getId()));
    }
}
