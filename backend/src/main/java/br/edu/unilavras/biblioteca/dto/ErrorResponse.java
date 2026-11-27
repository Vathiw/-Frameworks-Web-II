package br.edu.unilavras.biblioteca.dto;

import java.time.Instant;
import java.util.Map;

/**
 * Formato padrão de erro devolvido pela API (o frontend exibe a "mensagem").
 */
public record ErrorResponse(Instant timestamp, int status, String erro, String mensagem,
                            String caminho, Map<String, String> campos) {

    public static ErrorResponse of(int status, String erro, String mensagem, String caminho) {
        return new ErrorResponse(Instant.now(), status, erro, mensagem, caminho, null);
    }
}
