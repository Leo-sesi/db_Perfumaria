const Perfume = require('../model/Perfume')
const Usuario = require('../model/Usuario')


const cadastrar = async(req,res)=>{
    const valores = req.body
    console.log(valores)

    if(!valores.fragrancia ||!valores.volume ||!valores.quantidade ||!valores.preco ||!valores.idUsuario){
        return res.status(400).json({message: 'Todos os campos são obrigatórios!'})
    }
    try{
        const usuarioExiste = await Usuario.findByPk(valores.idUsuario)
        console.log('Usuário encontrado:', usuarioExiste)
        if(!usuarioExiste){
            return res.status(400).json({message: 'Usuario informado não encontrado!'})
        }

        await Perfume.create(valores)
        res.status(200).json({message: 'Perfume cadastrado com sucesso!'})
    }catch(err){
        console.error('Não foi possivel cadastrar o Perfume',err)
        res.status(500).json({message: 'Não foi possivel cadastrar o Perfume'})
    }
}

module.exports = {cadastrar}