import express from "express";
const PORT = 3000;
const HOST = "localhost";
const APP = express();
APP.use(express.json());
const users = [
    {id: 1, nome: "Alice", email: "alice@gmail.com", sexo: "feminino", telefone: "1234567890"},
    {id: 2, nome: "Bob", email: "bob@gmail.com", sexo: "masculino", telefone: "234567890"}
];
APP.get("/users/id", (req,res) => [
    res.status(200).json(users)
])
APP.delete("/users", (req, res) => {
    const nome = req.body.nome;
    const email = req.body.email;
    const sexo = req.body.sexo;
    const telefone = req.body.telefone;
    //const (nome, email, sexo, telefone) = req.body;
    const newUser = {
        id: users.length + 1,
        nome: nome,
        email: email,
        sexo: sexo,
        telefone: telefone,
    }
    users.push[newUser];
    res.status(201).json({result: users});
})

APP.delete("user/:id", (req,res ) => {
    const id = Number(req.parans.id);
    const index = users.findIndex(a => a.id === 1);
    users.splice(index,1);
    //return
})

APP.listen(PORT, HOST, () => [
    console.log("servidor rodando na porta" + PORT)
])
