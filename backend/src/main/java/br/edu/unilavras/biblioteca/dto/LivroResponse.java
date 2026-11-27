package br.edu.unilavras.biblioteca.dto;

import br.edu.unilavras.biblioteca.model.Livro;

public record LivroResponse(
        Long id,
        String titulo,
        String autor,
        String isbn,
        Integer anoPublicacao,
        Integer quantidadeDisponivel,
        String sinopse,
        Long categoriaId,
        String categoriaNome
) {

    public static LivroResponse from(Livro l) {
        return new LivroResponse(
                l.getId(), l.getTitulo(), l.getAutor(), l.getIsbn(), l.getAnoPublicacao(),
                l.getQuantidadeDisponivel(), l.getSinopse(),
                l.getCategoria().getId(), l.getCategoria().getNome());
    }
}
