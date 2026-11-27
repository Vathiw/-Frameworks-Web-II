package br.edu.unilavras.biblioteca.controller;

import com.jayway.jsonpath.JsonPath;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.context.TestPropertySource;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/**
 * Teste de ponta a ponta da API (banco H2 em memória):
 * rota protegida sem token -> registro -> CRUD de livro com token.
 */
@SpringBootTest
@AutoConfigureMockMvc
@TestPropertySource(properties = {
        "spring.datasource.url=jdbc:h2:mem:testdb;DB_CLOSE_DELAY=-1",
        "app.seed.enabled=true"
})
class ApiIntegrationTest {

    @Autowired
    MockMvc mvc;

    @Test
    void fluxoCompletoComJwt() throws Exception {
        // 1. Sem token: 401
        mvc.perform(get("/api/livros"))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.mensagem").exists());

        // 2. Registro devolve token
        String registro = mvc.perform(post("/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"nome":"Teste","email":"teste@exemplo.com","senha":"segredo123"}"""))
                .andExpect(status().isCreated())
                .andReturn().getResponse().getContentAsString();
        String bearer = "Bearer " + JsonPath.read(registro, "$.token");

        // 3. Login com senha errada: 401
        mvc.perform(post("/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"email":"teste@exemplo.com","senha":"errada"}"""))
                .andExpect(status().isUnauthorized());

        // 4. Lista categorias do seed
        String categorias = mvc.perform(get("/api/categorias").header("Authorization", bearer))
                .andExpect(status().isOk())
                .andReturn().getResponse().getContentAsString();
        Integer categoriaId = JsonPath.read(categorias, "$[0].id");

        // 4b. Listagem sem filtro, com busca e com categoria
        mvc.perform(get("/api/livros").header("Authorization", bearer))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(5));
        mvc.perform(get("/api/livros").param("busca", "MACHADO").header("Authorization", bearer))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(2));
        mvc.perform(get("/api/livros").param("categoriaId", "999").header("Authorization", bearer))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(0));

        // 5. CREATE
        String criado = mvc.perform(post("/api/livros").header("Authorization", bearer)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"titulo":"Livro Teste","autor":"Autor","isbn":"1234567890",
                                 "anoPublicacao":2020,"quantidadeDisponivel":1,"categoriaId":%d}"""
                                .formatted(categoriaId)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").exists())
                .andReturn().getResponse().getContentAsString();
        Integer livroId = JsonPath.read(criado, "$.id");

        // 6. Validação: título vazio -> 400 com mensagem
        mvc.perform(post("/api/livros").header("Authorization", bearer)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"titulo":"","autor":"A","isbn":"1234567891","quantidadeDisponivel":1,"categoriaId":%d}"""
                                .formatted(categoriaId)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.campos.titulo").exists());

        // 7. UPDATE
        mvc.perform(put("/api/livros/" + livroId).header("Authorization", bearer)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"titulo":"Livro Editado","autor":"Autor","isbn":"1234567890",
                                 "anoPublicacao":2021,"quantidadeDisponivel":5,"categoriaId":%d}"""
                                .formatted(categoriaId)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.titulo").value("Livro Editado"));

        // 8. Categoria com livros não pode ser excluída -> 409
        mvc.perform(delete("/api/categorias/" + categoriaId).header("Authorization", bearer))
                .andExpect(status().isConflict());

        // 9. DELETE e READ -> 404
        mvc.perform(delete("/api/livros/" + livroId).header("Authorization", bearer))
                .andExpect(status().isNoContent());
        mvc.perform(get("/api/livros/" + livroId).header("Authorization", bearer))
                .andExpect(status().isNotFound());
    }

    @Test
    void swaggerEhPublico() throws Exception {
        mvc.perform(get("/v3/api-docs"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.info.title").value("Biblioteca API"));
    }
}
