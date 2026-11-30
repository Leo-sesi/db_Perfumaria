const { Sequelize } = require('sequelize')

const db = new Sequelize('db_perfume','root','Talentus',{
    host: 'localhost',
    port: 3306,
    dialect: 'mysql'
})

module.exports = db