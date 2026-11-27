package br.edu.unilavras.biblioteca.repository;

import br.edu.unilavras.biblioteca.model.Livro;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface LivroRepository extends JpaRepository<Livro, Long> {

    boolean existsByIsbn(String isbn);

    boolean existsByIsbnAndIdNot(String isbn, Long id);

    long countByCategoriaId(Long categoriaId);

    /**
     * Busca por texto no título ou autor. "padrao" já vem em minúsculas e com
     * curingas (ex.: "%machado%"); "%%" retorna todos.
     * Obs.: não usamos parâmetros nulos (":x IS NULL") porque o PostgreSQL
     * não consegue inferir o tipo de um parâmetro nulo.
     */
    @Query("""
            SELECT l FROM Livro l JOIN FETCH l.categoria c
            WHERE LOWER(l.titulo) LIKE :padrao OR LOWER(l.autor) LIKE :padrao
            ORDER BY l.titulo
            """)
    List<Livro> buscarPorTexto(@Param("padrao") String padrao);

    /** Mesma busca, restrita a uma categoria. */
    @Query("""
            SELECT l FROM Livro l JOIN FETCH l.categoria c
            WHERE c.id = :categoriaId
              AND (LOWER(l.titulo) LIKE :padrao OR LOWER(l.autor) LIKE :padrao)
            ORDER BY l.titulo
            """)
    List<Livro> buscarPorTextoECategoria(@Param("padrao") String padrao, @Param("categoriaId") Long categoriaId);
}
