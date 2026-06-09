const express = require('express')
const app = express();

app.use(express.json())

//let estoque = "lapis"
let estoque = [
    {nome: "lapiseira", valor: 1.50, quantidade: 25},
    {nome: "borracha", valor: 2.90, quantidade: 30}, 
    {nome: "caderno", valor: 20.50, quantidade: 40}
]

const porta = 3000;

app.get('/produtos', (req, res) => {
    res.json(estoque)
})

app.post('/produtos', (req, res) => {
    const noveProduto = req.body;

    estoque.push(noveProduto)

    res.send("produto: " + noveProduto.nome + " cadastrado!")
});

app.listen(porta, () => {
    console.log ("servidor rodando na porta: " + porta)
})