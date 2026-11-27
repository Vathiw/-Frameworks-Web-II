package br.edu.unilavras.biblioteca.exception;

/** Lançada quando uma regra de negócio é violada, ex.: ISBN duplicado (HTTP 409). */
public class RegraNegocioException extends RuntimeException {
    public RegraNegocioException(String mensagem) {
        super(mensagem);
    }
}
