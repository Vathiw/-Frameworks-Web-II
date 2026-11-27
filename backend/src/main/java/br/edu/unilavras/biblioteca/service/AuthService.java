package br.edu.unilavras.biblioteca.service;

import br.edu.unilavras.biblioteca.dto.AuthResponse;
import br.edu.unilavras.biblioteca.dto.LoginRequest;
import br.edu.unilavras.biblioteca.dto.RegisterRequest;
import br.edu.unilavras.biblioteca.exception.CredenciaisInvalidasException;
import br.edu.unilavras.biblioteca.exception.RegraNegocioException;
import br.edu.unilavras.biblioteca.model.Usuario;
import br.edu.unilavras.biblioteca.repository.UsuarioRepository;
import br.edu.unilavras.biblioteca.security.JwtService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthService(UsuarioRepository usuarioRepository, PasswordEncoder passwordEncoder, JwtService jwtService) {
        this.usuarioRepository = usuarioRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    @Transactional
    public AuthResponse registrar(RegisterRequest req) {
        String email = req.email().trim().toLowerCase();
        if (usuarioRepository.existsByEmailIgnoreCase(email)) {
            throw new RegraNegocioException("Este e-mail já está cadastrado");
        }
        Usuario usuario = usuarioRepository.save(
                new Usuario(req.nome().trim(), email, passwordEncoder.encode(req.senha())));
        return gerarResposta(usuario);
    }

    @Transactional(readOnly = true)
    public AuthResponse login(LoginRequest req) {
        Usuario usuario = usuarioRepository.findByEmailIgnoreCase(req.email().trim())
                .orElseThrow(CredenciaisInvalidasException::new);
        if (!passwordEncoder.matches(req.senha(), usuario.getSenhaHash())) {
            throw new CredenciaisInvalidasException();
        }
        return gerarResposta(usuario);
    }

    private AuthResponse gerarResposta(Usuario u) {
        String token = jwtService.gerarToken(u.getEmail(), u.getNome());
        return new AuthResponse(token, "Bearer", jwtService.getExpiracaoMs(), u.getNome(), u.getEmail());
    }
}
