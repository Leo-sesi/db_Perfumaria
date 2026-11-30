const Usuario = require('./Usuario')
const Perfume = require('./Perfume')

Usuario.hasMany(Perfume,{
    foreignKey: 'idUsuario',
    as: 'perfumeUsuario',
    onDelete: 'CASCADE'
})

Perfume.belongsTo(Usuario,{
    foreignKey: 'idUsuario',
    as:'usuarioPerfume',
    allowNull: false
})

module.exports = {Usuario, Perfume}