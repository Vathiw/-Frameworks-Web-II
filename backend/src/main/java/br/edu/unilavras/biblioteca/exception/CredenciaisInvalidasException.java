package br.edu.unilavras.biblioteca.exception;

/** Lançada quando e-mail ou senha estão incorretos no login (HTTP 401). */
public class CredenciaisInvalidasException extends RuntimeException {
    public CredenciaisInvalidasException() {
        super("E-mail ou senha inválidos");
    }
}
