const Sequelize=require('sequelize');

const sequelize=require('../Util/database');

const cart=sequelize.define('cart',{
  id:{
    type:Sequelize.INTEGER,
    autoIncrement:true,
    allowNull:false,
    primaryKey:true
  }
})

module.exports=cart;