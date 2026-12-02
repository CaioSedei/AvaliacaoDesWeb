import express from 'express';
import { produtos, movimentacoes } from './repository/index.js';
import cors from 'cors'

const app = express()
app.use(express.json())
app.use(cors())



// ==============================================================================================
// Produto
// ==============================================================================================



//C - Produto
app.post("/api/v1/produto", (req, res) => {
    const { id, nome } = req.body

    if (!id || !nome) {
        res.send({ message: "Falta de informação" })
        return
    }

    produtos.push({ id: Number(id), nome })
    res.send({ message: "Produto criado com sucesso!" })
})

//R - Produtos
app.get("/api/v1/produtos", (req, res) => {
    res.json({ produtos })
})

//U - Produto
app.put("/api/v1/produto/:id", (req, res) => {
    const id = Number(req.params.id)
    const { nome } = req.body
    const produto = produtos.find(p => p.id === id)

    if (!produto) {
        res.status(404).send({ message: "Produto não encontrado!" })
        return
    }

    produto.nome = nome
    res.send({ message: "Produto alterado com sucesso" })
})

//D - Produto
app.delete("/api/v1/produto/:id", (req, res) => {
    const id = Number(req.params.id)
    const index = produtos.findIndex(item => item.id === id)

    if (index === -1) {
        res.status(404).send({ message: "Produto não encontrado" })
        return
    }

    produtos.splice(index, 1)
    res.send({ message: "Produto deletado com sucesso!" })
})




// ==============================================================================================
// Movimentação
// ==============================================================================================




//C - Movimentação
app.post("/api/v1/movimentacao", (req, res) => {
    const { id, produtoId, tipoMovimentacao, quantidade, responsavel } = req.body

    if (!id || !produtoId || !tipoMovimentacao || !quantidade || !responsavel) {
        res.send({ message: "Falta de informação" })
        return
    }
    if (tipoMovimentacao === "saida") {
        const saldo = movimentacoes
            .filter(movimentacao => movimentacao.produtoId === Number(produtoId))
            .reduce((total, movimentacao) => {
                return movimentacao.tipoMovimentacao === "entrada"
                    ? total + movimentacao.quantidade
                    : total - movimentacao.quantidade
            }, 0)

        if (Number(quantidade) > saldo) {
            res.send({ message: "Quantidade de saída maior que o estoque disponível" })
            return
        }
    }
    movimentacoes.push({ id: Number(id), produtoId: Number(produtoId), tipoMovimentacao, quantidade: Number(quantidade), responsavel })
    res.send({ message: "Movimentação criada com sucesso!" })
})

//R - Movimentações
app.get("/api/v1/movimentacoes", (req, res) => {
    const resultado = movimentacoes.map(m => {
        const produto = produtos.find(p => p.id === m.produtoId)
        return { ...m, produto: produto ? produto.nome : "Produto não encontrado" }
    })

    res.json({ movimentacoes: resultado })
})

//U - Movimentação
app.put("/api/v1/movimentacao/:id", (req, res) => {
    const id = Number(req.params.id)
    const { produtoId, tipoMovimentacao, quantidade, responsavel } = req.body
    const movimentacao = movimentacoes.find(m => m.id === id)

    if (!movimentacao) {
        res.status(404).send({ message: "Movimentação não encontrada" })
        return
    }
    if (tipoMovimentacao === "saida") {
        const saldo = movimentacoes
            .filter(m => m.produtoId === Number(produtoId) && m.id !== id)
            .reduce((total, m) => {
                return m.tipoMovimentacao === "entrada"
                    ? total + m.quantidade
                    : total - m.quantidade
            }, 0)

        if (Number(quantidade) > saldo) {
            res.send({ message: "Quantidade de saída maior que o estoque disponível" })
            return
        }
    }

    movimentacao.produtoId = Number(produtoId)
    movimentacao.tipoMovimentacao = tipoMovimentacao
    movimentacao.quantidade = Number(quantidade)
    movimentacao.responsavel = responsavel
    res.send({ message: "Movimentação alterada com sucesso" })
})

//D - Movimentação
app.delete("/api/v1/movimentacao/:id", (req, res) => {
    const id = Number(req.params.id)
    const index = movimentacoes.findIndex(m => m.id === id)

    if (index === -1) {
        res.status(404).send({ message: "Movimentação não encontrada" })
        return
    }

    movimentacoes.splice(index, 1)
    res.send({ message: "Movimentação deletada com sucesso!" })
})

app.get("/api/v1/estoque", (req, res) => {
    const estoque = produtos.map(produto => {
        const saldo = movimentacoes
            .filter(movimentacao => movimentacao.produtoId === produto.id)
            .reduce((total, movimentacao) => {
                return movimentacao.tipoMovimentacao === "entrada"
                    ? total + movimentacao.quantidade
                    : total - movimentacao.quantidade
            }, 0)
        return { id: produto.id, nome: produto.nome, saldo }
    })
    res.json({ estoque })
})

app.listen(3000, () => {
    console.log(`Servidor rodando em http://localhost:${3000}`);
});
