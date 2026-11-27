package br.edu.unilavras.biblioteca.dto;

public record AuthResponse(String token, String tipo, long expiraEmMs, String nome, String email) {
}
