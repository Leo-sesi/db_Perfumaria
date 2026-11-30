const Usuario = require('../model/Usuario')

const cadastrar = async(req,res)=>{
    const valores = req.body
    console.log(valores)

    if(!valores.nome ||!valores.email ||!valores.cpf ||!valores.telefone){
        return res.status(400).json({message: 'Todos os campos são obrigatórios!'})
    }
    try{
        await Usuario.create(valores)
        res.status(200).json({message: 'Usuário cadastrado com sucesso!'})
    }catch(err){
        console.error('Não foi possivel cadastrar o Usuário',err)
        res.status(500).json({message: 'Não foi possivel cadastrar o Usuário'})
    }
}

const consultar = async(req,res)=>{
    const id = req.params.id
    try{
        const dados = await Usuario.findByPk(id)
        if(!dados){
            res.status(400).json({message: 'Usuário não encontrado!'})
        }else{
            res.status(200).json(dados)
        }
    }catch(err){
        console.error('Não foi possivel encontrar o Usuário',err)
        res.status(500).json({message: 'Não foi possivel encontrar o Usuário'})
    }
}

module.exports = {cadastrar , consultar}