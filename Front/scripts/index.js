async function criar() {
    const id = Number(document.getElementById('id').value)
    const produto = document.getElementById('produto').value
    const tipoMovimentacao = document.getElementById('tipoMovimentacao').value
    const quantidade = Number(document.getElementById('quantidade').value)
    const responsavel = document.getElementById('responsavel').value
    //Realizar a requisição para o back
    const response = await fetch(
        'http://localhost:3000/api/v1/produto',
        {
            method: "POST",
            headers: {
                "content-Type": "application/json"
            },
            body: JSON.stringify({ id, produto, tipoMovimentacao, quantidade, responsavel })
        }
    )
    const data = await response.json()

    console.log(data)
    const resultado = document.getElementById('resultado')
    resultado.innerText = data.message
}

async function buscartodos() {
    // puxar os dados para exibir com um get listando todos os cadastros
    //fetch
    const response = await fetch('http://localhost:3000/api/v1/produtos')
    const data = await response.json()

    const lista = document.getElementById("listaUsuarios")
    lista.innerHTML = ""

    data.produtos.forEach(produto => {
        const li = document.createElement("li")
        li.innerText = "ID: " + produto.id + " | Produto: " + produto.produto + " | Tipo: " + produto.tipoMovimentacao + " | Quantidade: " + produto.quantidade + " | Responsável: " + produto.responsavel
        lista.appendChild(li)
    }
    );


    console.log(data)
}

async function alterar() {
    const id = document.getElementById('id').value
    const produto = document.getElementById('produto').value
    const tipoMovimentacao = document.getElementById('tipoMovimentacao').value
    const quantidade = Number(document.getElementById('quantidade').value)
    const responsavel = document.getElementById('responsavel').value

    const response = await fetch(
        `http://localhost:3000/api/v1/produto/${id}`,
        {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                produto,
                tipoMovimentacao,
                quantidade,
                responsavel
            })
        }
    )

    const data = await response.json()

    document.getElementById('resultado').innerText =
        data.message
    buscartodos()


}

async function deletar() {
    const id = document.getElementById('id').value

    if (!id) {
        alert("Informe o ID")
        return
    }

    const response = await fetch(
        `http://localhost:3000/api/v1/produto/${id}`,
        {
            method: "DELETE"
        }
    )

    const data = await response.json()

    document.getElementById('resultado').innerText =
        data.message || "Produto removido com sucesso"

    buscartodos()
}