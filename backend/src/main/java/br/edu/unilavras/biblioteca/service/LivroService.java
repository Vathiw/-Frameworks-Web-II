package br.edu.unilavras.biblioteca.service;

import br.edu.unilavras.biblioteca.dto.LivroRequest;
import br.edu.unilavras.biblioteca.dto.LivroResponse;
import br.edu.unilavras.biblioteca.exception.RecursoNaoEncontradoException;
import br.edu.unilavras.biblioteca.exception.RegraNegocioException;
import br.edu.unilavras.biblioteca.model.Livro;
import br.edu.unilavras.biblioteca.repository.LivroRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class LivroService {

    private final LivroRepository livroRepository;
    private final CategoriaService categoriaService;

    public LivroService(LivroRepository livroRepository, CategoriaService categoriaService) {
        this.livroRepository = livroRepository;
        this.categoriaService = categoriaService;
    }

    @Transactional(readOnly = true)
    public List<LivroResponse> listar(String busca, Long categoriaId) {
        String termo = (busca == null) ? "" : busca.trim().toLowerCase();
        String padrao = "%" + termo + "%";
        var livros = (categoriaId == null)
                ? livroRepository.buscarPorTexto(padrao)
                : livroRepository.buscarPorTextoECategoria(padrao, categoriaId);
        return livros.stream()
                .map(LivroResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public LivroResponse buscarPorId(Long id) {
        return LivroResponse.from(buscarEntidade(id));
    }

    @Transactional
    public LivroResponse criar(LivroRequest req) {
        String isbn = normalizarIsbn(req.isbn());
        if (livroRepository.existsByIsbn(isbn)) {
            throw new RegraNegocioException("Já existe um livro cadastrado com o ISBN " + isbn);
        }
        Livro livro = new Livro();
        preencher(livro, req, isbn);
        return LivroResponse.from(livroRepository.save(livro));
    }

    @Transactional
    public LivroResponse atualizar(Long id, LivroRequest req) {
        Livro livro = buscarEntidade(id);
        String isbn = normalizarIsbn(req.isbn());
        if (livroRepository.existsByIsbnAndIdNot(isbn, id)) {
            throw new RegraNegocioException("Já existe outro livro com o ISBN " + isbn);
        }
        preencher(livro, req, isbn);
        return LivroResponse.from(livro);
    }

    @Transactional
    public void excluir(Long id) {
        livroRepository.delete(buscarEntidade(id));
    }

    private Livro buscarEntidade(Long id) {
        return livroRepository.findById(id)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Livro " + id + " não encontrado"));
    }

    private void preencher(Livro livro, LivroRequest req, String isbn) {
        livro.setTitulo(req.titulo().trim());
        livro.setAutor(req.autor().trim());
        livro.setIsbn(isbn);
        livro.setAnoPublicacao(req.anoPublicacao());
        livro.setQuantidadeDisponivel(req.quantidadeDisponivel());
        livro.setSinopse(req.sinopse());
        livro.setCategoria(categoriaService.buscarEntidade(req.categoriaId()));
    }

    /** Remove hífens e espaços para evitar duplicidade como "978-85..." vs "97885...". */
    static String normalizarIsbn(String isbn) {
        return isbn.replaceAll("[\\s-]", "").toUpperCase();
    }
}
