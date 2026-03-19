// // responsavel por se comunicar com o banco de dados, usa o mysql2
// const mysql= require('mysql2')

// require('dotenv').config           //acessar as variaveis dotenv config

// const pool= mysql.createPool({                    //criar conexão que pode ser acessada varias vezesv (informações)
//     host: process.env.DB_HOST,
//     user: process.env.DB_USER,
//     password: process.env.DB_PASSWORD,
//     database: process.env.DB_DATABASE,
//     port: process.env.DB_PORT,
//     waitForConnections: true,
//     connectionLimit: 10,
//     queueLimit: 0,
// })

// module.exports= pool     //deixar o pull acessivel para o server.js

const mysql = require('mysql2')

require('dotenv').config()

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
})

module.exports = pool