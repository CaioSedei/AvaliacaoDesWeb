async function criarProduto() {
    const id = Number(document.getElementById("produtoId").value)
    const nome = document.getElementById("produtoNome").value

    const response = await fetch("http://localhost:3000/api/v1/produto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, nome })
    })

    const data = await response.json()
    document.getElementById("resultadoProduto").innerText = data.message
    buscarProdutos()
}

async function buscarProdutos() {
    const response = await fetch("http://localhost:3000/api/v1/produtos")
    const data = await response.json()
    const lista = document.getElementById("listaProdutos")
    lista.innerHTML = ""
    data.produtos.forEach(produto => {
        const li = document.createElement("li")
        li.innerText = "ID: " + produto.id + " | Produto: " + produto.nome
        lista.appendChild(li)
    })
}

async function alterarProduto() {
    const id = document.getElementById("produtoId").value
    const nome = document.getElementById("produtoNome").value

    const response = await fetch(`http://localhost:3000/api/v1/produto/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nome })
    })

    const data = await response.json()
    document.getElementById("resultadoProduto").innerText = data.message
    buscarProdutos()
}

async function deletarProduto() {
    const id = document.getElementById("produtoId").value
    const response = await fetch(`http://localhost:3000/api/v1/produto/${id}`, {
        method: "DELETE"
    })

    const data = await response.json()
    document.getElementById("resultadoProduto").innerText = data.message
    buscarProdutos()
}

buscarProdutos()
