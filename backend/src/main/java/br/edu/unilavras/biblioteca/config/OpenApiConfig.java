package br.edu.unilavras.biblioteca.config;

import io.swagger.v3.oas.annotations.OpenAPIDefinition;
import io.swagger.v3.oas.annotations.enums.SecuritySchemeType;
import io.swagger.v3.oas.annotations.info.Info;
import io.swagger.v3.oas.annotations.security.SecurityScheme;
import org.springframework.context.annotation.Configuration;

/**
 * Documentação OpenAPI / Swagger.
 * UI disponível em /swagger-ui.html e JSON em /v3/api-docs.
 */
@Configuration
@OpenAPIDefinition(info = @Info(
        title = "Biblioteca API",
        version = "1.0.0",
        description = "API REST para gerenciamento do acervo de uma biblioteca (livros e categorias). "
                + "Trabalho Final de Frameworks Web II - Unilavras. "
                + "Para testar as rotas protegidas: faça POST /auth/login, copie o token e clique em \"Authorize\"."))
@SecurityScheme(
        name = "bearerAuth",
        type = SecuritySchemeType.HTTP,
        scheme = "bearer",
        bearerFormat = "JWT",
        description = "Cole aqui o token retornado por /auth/login (sem o prefixo Bearer)")
public class OpenApiConfig {
}
