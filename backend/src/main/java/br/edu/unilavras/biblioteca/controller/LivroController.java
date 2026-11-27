package br.edu.unilavras.biblioteca.controller;

import br.edu.unilavras.biblioteca.dto.ErrorResponse;
import br.edu.unilavras.biblioteca.dto.LivroRequest;
import br.edu.unilavras.biblioteca.dto.LivroResponse;
import br.edu.unilavras.biblioteca.service.LivroService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/livros")
@Tag(name = "Livros", description = "CRUD de livros do acervo")
@SecurityRequirement(name = "bearerAuth")
@ApiResponse(responseCode = "401", description = "Token ausente ou inválido",
        content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
public class LivroController {

    private final LivroService service;

    public LivroController(LivroService service) {
        this.service = service;
    }

    @GetMapping
    @Operation(summary = "Listar livros", description = "Lista livros, com filtro opcional por texto e por categoria.")
    public List<LivroResponse> listar(
            @Parameter(description = "Texto contido no título ou autor") @RequestParam(required = false) String busca,
            @Parameter(description = "ID da categoria") @RequestParam(required = false) Long categoriaId) {
        return service.listar(busca, categoriaId);
    }

    @GetMapping("/{id}")
    @Operation(summary = "Buscar livro por ID")
    @ApiResponse(responseCode = "200", description = "Livro encontrado")
    @ApiResponse(responseCode = "404", description = "Livro não encontrado",
            content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    public LivroResponse buscar(@Parameter(description = "ID do livro") @PathVariable Long id) {
        return service.buscarPorId(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(summary = "Cadastrar livro")
    @ApiResponse(responseCode = "201", description = "Livro criado")
    @ApiResponse(responseCode = "400", description = "Dados inválidos",
            content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    @ApiResponse(responseCode = "404", description = "Categoria não encontrada",
            content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    @ApiResponse(responseCode = "409", description = "ISBN já cadastrado",
            content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    public LivroResponse criar(@Valid @RequestBody LivroRequest req) {
        return service.criar(req);
    }

    @PutMapping("/{id}")
    @Operation(summary = "Atualizar livro")
    @ApiResponse(responseCode = "200", description = "Livro atualizado")
    @ApiResponse(responseCode = "404", description = "Livro ou categoria não encontrado",
            content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    @ApiResponse(responseCode = "409", description = "ISBN já cadastrado em outro livro",
            content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    public LivroResponse atualizar(@PathVariable Long id, @Valid @RequestBody LivroRequest req) {
        return service.atualizar(id, req);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    @Operation(summary = "Excluir livro")
    @ApiResponse(responseCode = "204", description = "Livro excluído")
    @ApiResponse(responseCode = "404", description = "Livro não encontrado",
            content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    public void excluir(@PathVariable Long id) {
        service.excluir(id);
    }
}
