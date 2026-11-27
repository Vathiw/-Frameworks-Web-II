package br.edu.unilavras.biblioteca.dto;

import br.edu.unilavras.biblioteca.model.Categoria;

public record CategoriaResponse(Long id, String nome, String descricao, long totalLivros) {

    public static CategoriaResponse from(Categoria c, long totalLivros) {
        return new CategoriaResponse(c.getId(), c.getNome(), c.getDescricao(), totalLivros);
    }
}
