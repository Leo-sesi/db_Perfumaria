const { DataTypes, INTEGER } = require('sequelize')
const db = require('../db/conn')

const Perfume = db.define('perfume',{
    codPerfume:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    fragrancia:{
        type: DataTypes.ENUM('AMADEIRADO','FLORAL','CITRICO'),
        allowNull: false
    },
    volume:{
        type: DataTypes.FLOAT,
        allowNull: false
    },
    quantidade:{
        type: DataTypes.INTEGER,
        allowNull: false
    },
    preco:{
        type: DataTypes.DECIMAL(10,2),
        allowNull: false
    },
    idUsuario:{
        type: DataTypes.INTEGER,
        allowNull: false,
        references:{
            key: 'codUsuario',
            model: 'usuarios'
        }
    }
},{
    timestamps: false,
    tableName: 'perfumes'
})

module.exports = Perfume