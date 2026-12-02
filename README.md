# 📚 Biblioteca — Aplicação Full Stack (React + Spring Boot)

Trabalho Final de **Frameworks Web II** — Unilavras (Análise e Desenvolvimento de Sistemas).

Sistema para gerenciar o acervo de uma biblioteca: cadastro, consulta, edição e exclusão de **livros** e
**categorias**, com **autenticação JWT** e **documentação Swagger**.

## 👤 Integrante

- Matheus Carvalho Silva

## 🔗 Links

| O quê | Link |
|---|---|
| Frontend (deploy - Vercel) | https://frameworks-web-ii.vercel.app |
| Backend / Swagger UI (deploy - Render) | https://frameworks-web-ii.onrender.com/swagger-ui.html |
| Vídeo de demonstração (Google Drive) | https://drive.google.com/file/d/1MOIwa6R13Yn5gumCtgnqL8qbZrYn9_fi/view?usp=sharing |

> O backend está no plano gratuito do Render: após um período sem uso ele "dorme" e a primeira
> requisição pode levar cerca de 1 minuto.

## ✅ Funcionalidades

**Backend (Spring Boot API)**
- API RESTful com Spring Boot 4 e **Java 25**.
- Persistência com **Spring Data JPA**: H2 (local) ou PostgreSQL (produção).
- Entidades relacionadas: **Categoria 1 — N Livro** (+ `Usuario` para autenticação).
- **CRUD completo** de Livros e de Categorias.
- Validação dos dados (Bean Validation) e respostas de erro padronizadas em JSON.
- Regras de negócio: ISBN único, nome de categoria único e bloqueio da exclusão de categoria com livros.
- **Bônus — JWT:** Spring Security, rotas `/api/**` protegidas, endpoints públicos `/auth/login` e `/auth/register`.
- **Bônus — Swagger:** `springdoc-openapi` com todos os endpoints documentados (UI em `/swagger-ui.html`).
- Testes automatizados: unitários (Mockito) e de integração (MockMvc).

**Frontend (React)**
- React 19 + **Vite**, **React Router** (navegação), **Axios** (consumo da API) e **Material-UI**.
- Telas: Login, Cadastro, Acervo (busca e filtro por categoria), Detalhes do livro, Novo/Editar livro e Categorias.
- Componentização (`LivroCard`, `LivroForm`, `CategoriaDialog`, `ConfirmarExclusao`, `Feedback`...) e Hooks
  (`useState`, `useEffect`, contexto de autenticação e o hook customizado `useApi`).
- Indicadores de **loading** em todas as requisições e exibição das **mensagens de erro** da API.
- Token JWT enviado no cabeçalho `Authorization` por um interceptor do Axios; sessão expirada leva ao login.

## 🏗️ Arquitetura

```
biblioteca-fullstack/
├── backend/                       Spring Boot API
│   └── src/main/java/br/edu/unilavras/biblioteca/
│       ├── controller/            Endpoints REST (+ anotações Swagger)
│       ├── service/               Regras de negócio
│       ├── repository/            Spring Data JPA
│       ├── model/                 Entidades JPA (Livro, Categoria, Usuario)
│       ├── dto/                   Objetos de entrada/saída (records)
│       ├── security/              JWT + Spring Security
│       ├── exception/             Tratamento global de erros
│       └── config/                OpenAPI e dados iniciais
└── frontend/                      React + Vite
    └── src/
        ├── api/                   Axios (interceptor JWT) e serviços
        ├── contexts/              AuthContext e notificações
        ├── hooks/                 useApi (loading/erro/dados)
        ├── components/            Componentes reutilizáveis
        └── pages/                 Telas da aplicação
```

### Endpoints

| Método | Rota | Acesso | Descrição |
|---|---|---|---|
| POST | `/auth/register` | público | Cadastra usuário e retorna token |
| POST | `/auth/login` | público | Login e retorna token |
| GET | `/api/livros?busca=&categoriaId=` | 🔒 JWT | Lista/filtra livros |
| GET | `/api/livros/{id}` | 🔒 JWT | Detalha livro |
| POST | `/api/livros` | 🔒 JWT | Cria livro |
| PUT | `/api/livros/{id}` | 🔒 JWT | Atualiza livro |
| DELETE | `/api/livros/{id}` | 🔒 JWT | Exclui livro |
| GET/POST | `/api/categorias` | 🔒 JWT | Lista / cria categoria |
| GET/PUT/DELETE | `/api/categorias/{id}` | 🔒 JWT | Detalha / atualiza / exclui categoria |

## ▶️ Como executar localmente

### Pré-requisitos
- **JDK 25** (`JAVA_HOME` apontando para ele)
- **Node.js 20+** e npm

### 1. Backend

```bash
cd backend
./mvnw spring-boot:run          # Windows: mvnw.cmd spring-boot:run
```

- API: http://localhost:8080
- Swagger UI: http://localhost:8080/swagger-ui.html
- Por padrão usa H2 em arquivo (`backend/data/`) e já cria 3 categorias e 5 livros de exemplo.
- Testes: `./mvnw test`

**Variáveis de ambiente (opcionais localmente, obrigatórias em produção):**

| Variável | Padrão | Uso |
|---|---|---|
| `PORT` | `8080` | Porta HTTP |
| `DB_URL` | H2 em arquivo | Ex.: `jdbc:postgresql://host:5432/biblioteca` |
| `DB_USERNAME` / `DB_PASSWORD` | `sa` / vazio | Credenciais do banco |
| `JWT_SECRET` | segredo de dev | Chave Base64 (32+ bytes) para assinar os tokens |
| `JWT_EXPIRATION_MS` | `86400000` | Validade do token (24 h) |
| `CORS_ORIGINS` | `http://localhost:5173` | URL(s) do frontend, separadas por vírgula |

### 2. Frontend

```bash
cd frontend
cp .env.example .env            # ajuste VITE_API_URL se necessário
npm install
npm run dev
```

Acesse http://localhost:5173, crie uma conta em **Cadastre-se** e use o sistema.

## 🧪 Testando a API pelo Swagger

1. Abra `/swagger-ui.html`.
2. Execute `POST /auth/register` (ou `/auth/login`) e copie o `token` da resposta.
3. Clique em **Authorize**, cole o token e confirme.
4. Agora as rotas `/api/**` respondem; sem token elas retornam **401**.

## 🛠️ Tecnologias

Java 25 · Spring Boot 4.1 · Spring Data JPA · Spring Security · JJWT 0.13 · springdoc-openapi 3 · H2 / PostgreSQL ·
React 19 · Vite · React Router 7 · Axios · Material-UI 9
