package br.edu.unilavras.biblioteca.config;

import br.edu.unilavras.biblioteca.model.Categoria;
import br.edu.unilavras.biblioteca.model.Livro;
import br.edu.unilavras.biblioteca.repository.CategoriaRepository;
import br.edu.unilavras.biblioteca.repository.LivroRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

/**
 * Popula o banco com algumas categorias e livros de exemplo quando ele está vazio,
 * para a aplicação já abrir com dados na demonstração.
 * Desative com app.seed.enabled=false.
 */
@Component
@ConditionalOnProperty(name = "app.seed.enabled", havingValue = "true", matchIfMissing = true)
public class DataLoader implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DataLoader.class);

    private final CategoriaRepository categoriaRepository;
    private final LivroRepository livroRepository;

    public DataLoader(CategoriaRepository categoriaRepository, LivroRepository livroRepository) {
        this.categoriaRepository = categoriaRepository;
        this.livroRepository = livroRepository;
    }

    @Override
    @Transactional
    public void run(String... args) {
        if (categoriaRepository.count() > 0) {
            return;
        }
        Categoria romance = categoriaRepository.save(new Categoria("Romance", "Ficção e literatura clássica"));
        Categoria tecnologia = categoriaRepository.save(new Categoria("Tecnologia", "Programação e engenharia de software"));
        Categoria fantasia = categoriaRepository.save(new Categoria("Fantasia", "Mundos fantásticos e aventuras"));

        livroRepository.save(livro("Dom Casmurro", "Machado de Assis", "9788535910663", 1899, 3, romance,
                "Bentinho relembra sua vida e o ciúme que sente de Capitu."));
        livroRepository.save(livro("Memórias Póstumas de Brás Cubas", "Machado de Assis", "9788525406958", 1881, 2, romance,
                "Um defunto-autor narra a própria vida com ironia."));
        livroRepository.save(livro("Código Limpo", "Robert C. Martin", "9788576082675", 2008, 4, tecnologia,
                "Boas práticas para escrever código legível e de fácil manutenção."));
        livroRepository.save(livro("Entendendo Algoritmos", "Aditya Y. Bhargava", "9788575225639", 2017, 2, tecnologia,
                "Guia ilustrado sobre algoritmos para programadores."));
        livroRepository.save(livro("O Hobbit", "J. R. R. Tolkien", "9788595084742", 1937, 1, fantasia,
                "Bilbo Bolseiro parte em uma aventura inesperada."));

        log.info("Dados de exemplo carregados: {} categorias, {} livros",
                categoriaRepository.count(), livroRepository.count());
    }

    private static Livro livro(String titulo, String autor, String isbn, int ano, int qtd,
                               Categoria categoria, String sinopse) {
        Livro l = new Livro();
        l.setTitulo(titulo);
        l.setAutor(autor);
        l.setIsbn(isbn);
        l.setAnoPublicacao(ano);
        l.setQuantidadeDisponivel(qtd);
        l.setCategoria(categoria);
        l.setSinopse(sinopse);
        return l;
    }
}
