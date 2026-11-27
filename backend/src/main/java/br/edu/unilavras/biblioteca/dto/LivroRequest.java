package br.edu.unilavras.biblioteca.dto;

import jakarta.validation.constraints.*;

public record LivroRequest(
        @NotBlank(message = "O título é obrigatório")
        @Size(max = 150, message = "O título deve ter no máximo 150 caracteres")
        String titulo,

        @NotBlank(message = "O autor é obrigatório")
        @Size(max = 120, message = "O autor deve ter no máximo 120 caracteres")
        String autor,

        @NotBlank(message = "O ISBN é obrigatório")
        @Pattern(regexp = "^[0-9Xx-]{10,17}$", message = "ISBN inválido (use 10 ou 13 dígitos, hífens opcionais)")
        String isbn,

        @Min(value = 1000, message = "Ano de publicação inválido")
        @Max(value = 2100, message = "Ano de publicação inválido")
        Integer anoPublicacao,

        @NotNull(message = "A quantidade disponível é obrigatória")
        @PositiveOrZero(message = "A quantidade não pode ser negativa")
        Integer quantidadeDisponivel,

        @Size(max = 1000, message = "A sinopse deve ter no máximo 1000 caracteres")
        String sinopse,

        @NotNull(message = "A categoria é obrigatória")
        Long categoriaId
) {
}
