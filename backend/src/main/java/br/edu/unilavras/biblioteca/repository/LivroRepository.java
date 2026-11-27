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
     * Busca livros por texto (título ou autor) e/ou categoria.
     * Parâmetros nulos são ignorados.
     */
    @Query("""
            SELECT l FROM Livro l JOIN FETCH l.categoria c
            WHERE (:busca IS NULL
                   OR LOWER(l.titulo) LIKE LOWER(CONCAT('%', :busca, '%'))
                   OR LOWER(l.autor)  LIKE LOWER(CONCAT('%', :busca, '%')))
              AND (:categoriaId IS NULL OR c.id = :categoriaId)
            ORDER BY l.titulo
            """)
    List<Livro> buscar(@Param("busca") String busca, @Param("categoriaId") Long categoriaId);
}
