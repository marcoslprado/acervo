# 📚 Acervo

Catálogo pessoal de **livros, filmes e séries**: registre o que você já leu e assistiu, avalie para lembrar dos seus favoritos e mantenha uma lista do que quer ver ou ler no futuro.

> 🚧 **Em desenvolvimento.** Projeto de estudo de Angular, construído de forma incremental.

## ✨ Funcionalidades

- [ ] Cadastro de livros, filmes e séries
- [ ] Status de cada item: *quero ler/assistir*, *em andamento* e *concluído*
- [ ] Avaliação por nota (estrelas) e resenha pessoal
- [ ] Marcação de favoritos
- [ ] Filtros e busca por tipo, status, nota e gênero
- [ ] Busca de dados e capas em APIs públicas (TMDB, Open Library)
- [ ] Autenticação de usuário
- [ ] Estatísticas (itens por ano, gêneros mais frequentes, média de notas)

## 🛠️ Tecnologias

**Front-end (atual)**

- [Angular](https://angular.dev) 22 com componentes standalone
- TypeScript
- Angular CLI

**Back-end e banco de dados (planejado)**

- [NestJS](https://nestjs.com) (API REST em TypeScript)
- [PostgreSQL](https://www.postgresql.org) hospedado no [Supabase](https://supabase.com)
- [Prisma](https://www.prisma.io) como ORM

## 🚀 Como executar

Pré-requisitos: [Node.js](https://nodejs.org) (versão LTS) e npm.

```bash
# clonar o repositório
git clone <url-do-repositorio>
cd acervo/frontend

# instalar dependências
npm install

# iniciar o servidor de desenvolvimento
npm start
```

> O repositório é um monorepo: o Angular fica em `frontend/` e a API NestJS ficará em `backend/`.

Acesse `http://localhost:4200/`. A aplicação recarrega automaticamente ao salvar alterações.

## 📜 Scripts (em `frontend/`)

| Comando         | Descrição                                |
| --------------- | ---------------------------------------- |
| `npm start`     | Servidor de desenvolvimento              |
| `npm run build` | Build de produção (saída em `dist/`)     |
| `npm test`      | Executa os testes unitários              |

## 🗺️ Roadmap

1. Estrutura do app, rotas e layout base
2. CRUD de itens com dados locais
3. Integração com back-end e banco de dados
4. Integração com APIs de metadados (capas e sinopses)
5. Autenticação
6. Deploy

## 👤 Autor

Marcos de Lima Prado
