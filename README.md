# Gestão de Estoque

Projeto simples de gestão de estoque desenvolvido em HTML, CSS, JavaScript e Node.js.

O sistema permite cadastrar produtos e registrar entradas e saídas no estoque.

## Estrutura do projeto

- `Front/` - Interface do sistema.
- `Front/index.html` - Página principal.
- `Front/movimentacao.html` - Página de movimentações.
- `Front/scripts/index.js` - Requisições da página de produtos.
- `Front/scripts/movimentacao.js` - Requisições da página de movimentações.
- `Front/styles/estilo.css` - Estilos da página.
- `Back/` - Servidor da API.
- `Back/index.js` - Endpoints da aplicação.
- `Back/repository/index.js` - Dados de produtos e movimentações.

## Funcionalidades

### Produtos

- Criar produto.
- Alterar produto.
- Excluir produto.
- Listar produtos.

### Movimentações

- Criar entrada ou saída.
- Alterar movimentação.
- Excluir movimentação.
- Listar movimentações.
- Informar o responsável pela movimentação.

### Estoque

- Calcular o saldo de cada produto.
- Entradas aumentam o saldo.
- Saídas diminuem o saldo.
- Não permite saída quando a quantidade informada for maior que o saldo disponível.

## Pré-requisitos

- Node.js instalado.

## Como executar

### 1. Instalar as dependências do backend

```powershell
cd Back
npm install
```

### 2. Iniciar o servidor

```powershell
node index.js
```

O servidor ficará disponível em:

```text
http://localhost:3000
```

### 3. Abrir o front-end

Abra o arquivo:

```text
Front/index.html
```

## Endpoints da API

### Produtos

| Método | Endpoint | Descrição |
|---|---|---|
| `POST` | `/api/v1/produto` | Criar produto |
| `GET` | `/api/v1/produtos` | Listar produtos |
| `PUT` | `/api/v1/produto/:id` | Alterar produto |
| `DELETE` | `/api/v1/produto/:id` | Excluir produto |

Exemplo de corpo para criar um produto:

```json
{
  "id": 3,
  "nome": "Leite"
}
```

### Movimentações

| Método | Endpoint | Descrição |
|---|---|---|
| `POST` | `/api/v1/movimentacao` | Criar movimentação |
| `GET` | `/api/v1/movimentacoes` | Listar movimentações |
| `PUT` | `/api/v1/movimentacao/:id` | Alterar movimentação |
| `DELETE` | `/api/v1/movimentacao/:id` | Excluir movimentação |

Exemplo de corpo para criar uma movimentação:

```json
{
  "id": 4,
  "produtoId": 1,
  "tipoMovimentacao": "entrada",
  "quantidade": 10,
  "responsavel": "Caio"
}
```

Os tipos de movimentação aceitos são:

- `entrada`
- `saida`

### Estoque

| Método | Endpoint | Descrição |
|---|---|---|
| `GET` | `/api/v1/estoque` | Consultar saldo dos produtos |
