# Welhome Imóveis - CRUD Fullstack

Aplicação fullstack para gerenciar imóveis da Welhome.

## Tecnologias Utilizadas
- **Backend:** Node.js + Express (estrutura MVC)
- **Banco de dados:** Arquivo JSON
- **Frontend:** React

## Estrutura do Projeto
```
backend/
  controllers/
  models/
  routes/
  index.js
  properties.json
frontend/
  src/
    App.js
    index.js
  public/
    index.html
```

## Funcionalidades
### Backend
- API RESTful para imóveis
- Endpoints:
  - `GET /properties` — lista todos os imóveis
  - `POST /properties` — cria um imóvel
  - `PUT /properties/:id` — edita um imóvel
  - `DELETE /properties/:id` — remove um imóvel
- Campos do imóvel:
  - `id` (auto)
  - `title` (string, mínimo 3 caracteres)
  - `address` (string, mínimo 5 caracteres)
  - `status` (active | inactive)
- Estrutura MVC organizada
- Cache em memória para consultas (TTL: 3 dias)
- Validação dos dados recebidos
- Tratamento de erros e mensagens explicativas

### Frontend
- Página única e responsiva
- Tabela com lista de imóveis (aparece ao clicar em "Listar Todos")
- Busca por título ou ID
- Formulário para adicionar/editar imóvel (validação de campos)
- Botões para editar, deletar (com confirmação) e listar todos
- Feedback visual: mensagens de sucesso, erro e loading
- Botão para limpar busca
- Inputs e botões desabilitados durante requisições

## Como rodar o projeto

### 1. Backend
```bash
cd backend
npm install
npm start
```
O backend ficará disponível em `http://localhost:3001`

### 2. Frontend
```bash
cd frontend
npm install
npm start
```
O frontend ficará disponível em `http://localhost:3000`

## Observações
- O backend salva os dados em `properties.json`.
- O frontend consome a API do backend.
- Estrutura MVC facilita manutenção e escalabilidade.

## Autor
Mario Luz
