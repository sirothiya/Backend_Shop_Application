const Sequelize=require('sequelize');

const sequelize=require('../Util/database')

const order=sequelize.define('order',{
    id:{
        type:Sequelize.INTEGER,
        autoIncrement:true,
        allowNull:false,
        primaryKey:true
    }
})

module.exports=order;