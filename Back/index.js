import express from 'express';
import db from './repository/index.js';
import cors from 'cors'

const app = express()
app.use(express.json())
app.use(cors())

//C
app.post("/api/v1/produto", (req, res) => {
    //id, produto, tipoMovimentacao, quantidade, responsavel
    const { id, produto, tipoMovimentacao, quantidade, responsavel } = req.body

    if (!id || !produto || !tipoMovimentacao || !quantidade || !responsavel) {
        //avisar q é para enviar tudo
        res.send({ message: "Falta de informação" })
        return
    }
    //cadastrar
    db.push({ id, produto, tipoMovimentacao, quantidade, responsavel })
    res.send({ message: "Produto criado com sucesso!" })
})

app.get("/api/v1/produtos", (req, res) => {
    res.json({ produtos: db })
})

//R
app.get("/api/v1/produto/:id", (req, res) => {
    const id = Number(req.params.id)

    const produto = db.find(p => p.id === id)

    if (!produto) {
        res.status(404).send({ message: "Produto não encontrado!" })
        return
    }
    res.send({ message: "Produto encontrado com sucesso", produto })
})
//U
app.put("/api/v1/produto/:id", (req, res) => {
    const id = Number(req.params.id)
    const { produto, tipoMovimentacao, quantidade, responsavel } = req.body
    const existingProduto = db.find(it => it.id === id)

    if (!existingProduto) {
        res.status(404).send({ message: "Produto não encontrado!" })
        return
    }

    existingProduto.produto = produto
    existingProduto.tipoMovimentacao = tipoMovimentacao
    existingProduto.quantidade = quantidade
    existingProduto.responsavel = responsavel
    res.send({ message: "Produto alterado com sucesso" })
})
//D
app.delete("/api/v1/produto/:id", (req, res) => {
    console.log("deletado")
    const id = Number(req.params.id)

    const index = db.findIndex(it => it.id === id)

    if (index === -1) {
        res.status(404).send({ message: "Produto não encontrado" })
        return
    }

    db.splice(index, 1)

    res.send({ message: "Produto deletado com sucesso!" })

})

app.listen(3000, () => {
    console.log(`Servidor rodando em http://localhost:${3000}`);
});
