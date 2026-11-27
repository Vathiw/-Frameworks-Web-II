package br.edu.unilavras.biblioteca.exception;

/** Lançada quando um recurso não existe (HTTP 404). */
public class RecursoNaoEncontradoException extends RuntimeException {
    public RecursoNaoEncontradoException(String mensagem) {
        super(mensagem);
    }
}
