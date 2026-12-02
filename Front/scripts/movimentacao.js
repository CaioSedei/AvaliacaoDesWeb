async function buscarProdutos() {
    const response = await fetch("http://localhost:3000/api/v1/produtos")
    const data = await response.json()
    const select = document.getElementById("movimentacaoProduto")

    select.innerHTML = ""
    data.produtos.forEach(produto => {
        const option = document.createElement("option")
        option.value = produto.id
        option.text = produto.nome
        select.appendChild(option)
    })
}

async function criarMovimentacao() {
    const id = Number(document.getElementById("movimentacaoId").value)
    const produtoId = Number(document.getElementById("movimentacaoProduto").value)
    const tipoMovimentacao = document.getElementById("tipoMovimentacao").value
    const quantidade = Number(document.getElementById("quantidade").value)
    const responsavel = document.getElementById("responsavel").value

    const response = await fetch("http://localhost:3000/api/v1/movimentacao", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, produtoId, tipoMovimentacao, quantidade, responsavel })
    })

    const data = await response.json()
    document.getElementById("resultadoMovimentacao").innerText = data.message
    buscartodos()
}

async function alterarMovimentacao() {
    const id = document.getElementById("movimentacaoId").value
    const produtoId = Number(document.getElementById("movimentacaoProduto").value)
    const tipoMovimentacao = document.getElementById("tipoMovimentacao").value
    const quantidade = Number(document.getElementById("quantidade").value)
    const responsavel = document.getElementById("responsavel").value

    const response = await fetch(`http://localhost:3000/api/v1/movimentacao/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ produtoId, tipoMovimentacao, quantidade, responsavel })
    })

    const data = await response.json()
    document.getElementById("resultadoMovimentacao").innerText = data.message
    buscartodos()
}

async function deletarMovimentacao() {
    const id = document.getElementById("movimentacaoId").value

    const response = await fetch(`http://localhost:3000/api/v1/movimentacao/${id}`, {
        method: "DELETE"
    })

    const data = await response.json()
    document.getElementById("resultadoMovimentacao").innerText = data.message
    buscartodos()
}

async function buscartodos() {
    const response = await fetch("http://localhost:3000/api/v1/movimentacoes")
    const data = await response.json()
    const lista = document.getElementById("listaMovimentacoes")
    lista.innerHTML = ""

    data.movimentacoes.forEach(movimentacao => {
        const li = document.createElement("li")
        li.innerText = "ID: " + movimentacao.id +
            " | Produto: " + movimentacao.produto +
            " | Tipo: " + movimentacao.tipoMovimentacao +
            " | Quantidade: " + movimentacao.quantidade +
            " | Responsável: " + movimentacao.responsavel
        lista.appendChild(li)
    })

    buscarEstoque()
}

async function buscarEstoque() {
    const response = await fetch("http://localhost:3000/api/v1/estoque")
    const data = await response.json()
    const lista = document.getElementById("listaEstoque")
    lista.innerHTML = ""

    data.estoque.forEach(produto => {
        const li = document.createElement("li")
        li.innerText = "ID: " + produto.id +
            " | Produto: " + produto.nome +
            " | Saldo: " + produto.saldo
        lista.appendChild(li)
    })
}

buscarProdutos()
buscartodos()
